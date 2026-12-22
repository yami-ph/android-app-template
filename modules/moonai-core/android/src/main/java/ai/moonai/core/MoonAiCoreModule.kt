package ai.moonai.core

import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class MoonAiCoreModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("MoonAiCore")

    AsyncFunction("getPlatformInfo") {
      mapOf(
        "platform" to "android",
        "androidApiLevel" to Build.VERSION.SDK_INT
      )
    }
  }
}
