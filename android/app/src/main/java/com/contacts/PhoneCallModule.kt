package com.contacts

import android.telephony.PhoneStateListener
import android.telephony.TelephonyManager
import com.facebook.react.bridge.Callback
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class PhoneCallModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
    private val telephonyManager: TelephonyManager = reactContext.getSystemService(ReactApplicationContext.TELEPHONY_SERVICE) as TelephonyManager

    override fun getName(): String {
        return "PhoneCallModule"
    }

    @ReactMethod
    fun startMonitoringCallStatus(callback: Callback) {
        val phoneStateListener = object : PhoneStateListener() {
            override fun onCallStateChanged(state: Int, incomingNumber: String) {
                super.onCallStateChanged(state, incomingNumber)

                when (state) {
                    TelephonyManager.CALL_STATE_IDLE -> callback.invoke("Call ended")
                    TelephonyManager.CALL_STATE_OFFHOOK, TelephonyManager.CALL_STATE_RINGING -> {
                        // Call in progress
                    }
                }
            }
        }

        telephonyManager.listen(phoneStateListener, PhoneStateListener.LISTEN_CALL_STATE)
    }
}
