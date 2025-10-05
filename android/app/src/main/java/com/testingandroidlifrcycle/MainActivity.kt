package com.testingandroidlifrcycle

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import android.util.Log

class MainActivity : ReactActivity() {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "testingAndroidLifrCycle"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
  
   override fun onStop() {
    super.onStop()
    if (LifecycleModule.isExternalIntentOpen) {
      Log.d("Lifecycle", "External intent open — skipping kill")
      } else {
            Log.d("Lifecycle", "App backgrounded — performing kill")
            // finishAffinity()  // uncomment if you want to close app
            finishAffinity() // Closes all activities and exits the app
            System.exit(0)
        }
    }
}
