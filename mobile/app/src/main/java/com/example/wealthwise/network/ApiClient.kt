package com.example.wealthwise.network

import okhttp3.OkHttpClient
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory

object ApiClient {

    // Change this to true when testing on emulator, false when testing on real phone
    private const val USE_EMULATOR = false

    // Replace with your PC's local IPv4 address for real phone testing
    private const val LOCAL_IP = "192.168.1.6"

    private val BASE_URL = if (USE_EMULATOR) {
        "http://10.0.2.2:8080/"
    } else {
        "http://$LOCAL_IP:8080/"
    }

    private val client = OkHttpClient.Builder().build()

    val authService: AuthService by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .client(client)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
            .create(AuthService::class.java)
    }
}