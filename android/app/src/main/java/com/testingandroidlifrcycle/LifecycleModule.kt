package com.testingandroidlifrcycle

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class LifecycleModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    companion object {
        var isExternalIntentOpen: Boolean = false
    }

    override fun getName(): String {
        return "LifecycleModule"
    }

    @ReactMethod
    fun setExternalIntentOpen(value: Boolean) {
        isExternalIntentOpen = value
    }
}
