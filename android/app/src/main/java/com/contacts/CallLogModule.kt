package com.contacts

import android.content.ContentResolver
import android.content.Context
import android.database.Cursor
import android.provider.CallLog
import com.facebook.react.bridge.*
import java.util.*

class CallLogModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "CallLogModule"
    }

    @ReactMethod
    fun getCallLogs(callback: Callback) {
        val callLogs: MutableList<String> = ArrayList()

        val contentResolver: ContentResolver = reactApplicationContext.contentResolver

        val cursor: Cursor? = contentResolver.query(
            CallLog.Calls.CONTENT_URI,
            null,
            null,
            null,
            CallLog.Calls.DATE + " DESC"
        )

        cursor?.use {
            val numberIndex: Int = it.getColumnIndex(CallLog.Calls.NUMBER)
            while (it.moveToNext()) {
                val phoneNumber: String = it.getString(numberIndex)
                callLogs.add(phoneNumber)
            }
        }

        cursor?.close()

        callback.invoke(callLogs)
    }
}
