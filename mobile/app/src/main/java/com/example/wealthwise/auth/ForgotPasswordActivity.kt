package com.example.wealthwise.auth

import android.content.Intent
import android.os.Bundle
import android.view.View
import androidx.appcompat.app.AppCompatActivity
import com.example.wealthwise.databinding.ActivityForgotPasswordBinding

class ForgotPasswordActivity : AppCompatActivity() {

    private lateinit var binding: ActivityForgotPasswordBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        binding = ActivityForgotPasswordBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnBack.setOnClickListener {
            finish()
        }

        binding.btnSendReset.setOnClickListener {
            handleSubmit()
        }

        binding.tvBackToSignIn.setOnClickListener {
            startActivity(Intent(this, LoginActivity::class.java))
        }

        binding.btnBackToLogin.setOnClickListener {
            startActivity(Intent(this, LoginActivity::class.java))
        }

        binding.btnTryDifferentEmail.setOnClickListener {

            binding.successLayout.visibility = View.GONE
            binding.mainContent.visibility = View.VISIBLE
        }
    }

    private fun handleSubmit() {

        val email = binding.etEmail.text.toString().trim()

        if (email.isNotEmpty()) {

            binding.tvSubmittedEmail.text = email

            binding.mainContent.visibility = View.GONE
            binding.successLayout.visibility = View.VISIBLE
        }
    }
}