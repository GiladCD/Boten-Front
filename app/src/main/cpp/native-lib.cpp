// Starts Node.js (nodejs-mobile's libnode) inside the app, for hosting a
// game from the phone. Node runs on the calling thread until it exits, and
// can only be started once per process.
#include <jni.h>
#include <android/log.h>
#include <fcntl.h>
#include <unistd.h>
#include <cstdlib>
#include <cstring>
#include <string>
#include <vector>

#include "node.h"

namespace {

std::string toString(JNIEnv* env, jstring s) {
  const char* chars = env->GetStringUTFChars(s, nullptr);
  std::string out(chars);
  env->ReleaseStringUTFChars(s, chars);
  return out;
}

std::vector<std::string> toStrings(JNIEnv* env, jobjectArray array) {
  std::vector<std::string> out;
  jsize n = env->GetArrayLength(array);
  for (jsize i = 0; i < n; i++) {
    auto s = static_cast<jstring>(env->GetObjectArrayElement(array, i));
    out.push_back(toString(env, s));
    env->DeleteLocalRef(s);
  }
  return out;
}

}  // namespace

extern "C" JNIEXPORT jint JNICALL
Java_io_openfront_friends_NodeRunner_startNode(JNIEnv* env, jclass,
                                               jobjectArray jargs,
                                               jobjectArray jenv,
                                               jstring jlog) {
  // The server's output goes to a log file the app can show.
  std::string logPath = toString(env, jlog);
  int fd = open(logPath.c_str(), O_WRONLY | O_CREAT | O_TRUNC, 0644);
  if (fd >= 0) {
    dup2(fd, STDOUT_FILENO);
    dup2(fd, STDERR_FILENO);
    close(fd);
  }
  setvbuf(stdout, nullptr, _IONBF, 0);
  setvbuf(stderr, nullptr, _IONBF, 0);

  for (const std::string& kv : toStrings(env, jenv)) {
    putenv(strdup(kv.c_str()));  // putenv keeps the pointer: never freed
  }

  // Node wants its arguments one after another in a single block of memory.
  std::vector<std::string> args = toStrings(env, jargs);
  size_t total = 0;
  for (const std::string& a : args) total += a.size() + 1;
  char* block = static_cast<char*>(calloc(total, 1));
  std::vector<char*> argv;
  char* p = block;
  for (const std::string& a : args) {
    memcpy(p, a.c_str(), a.size());
    argv.push_back(p);
    p += a.size() + 1;
  }
  __android_log_print(ANDROID_LOG_INFO, "BotenHost", "starting node");
  int code = node::Start(static_cast<int>(argv.size()), argv.data());
  __android_log_print(ANDROID_LOG_INFO, "BotenHost", "node exited %d", code);
  return code;
}
