package com.example.wealthwise.auth

import android.content.Intent
import android.os.Bundle
import android.view.View
import androidx.appcompat.app.AppCompatActivity
import com.example.wealthwise.dashboard.DashboardActivity
import com.example.wealthwise.databinding.ActivityLoginBinding
import android.widget.Toast
import com.example.wealthwise.network.ApiClient
import com.example.wealthwise.network.AuthResponse
import com.example.wealthwise.network.LoginRequest
import com.example.wealthwise.utils.TokenManager
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class LoginActivity : AppCompatActivity() {

    private lateinit var binding: ActivityLoginBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        binding = ActivityLoginBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnSignIn.setOnClickListener {
            handleSubmit()
        }

        binding.tvForgotPassword.setOnClickListener {
            startActivity(Intent(this, ForgotPasswordActivity::class.java))
        }

        binding.tvSignUp.setOnClickListener {
            startActivity(Intent(this, RegisterActivity::class.java))
        }
    }

    private fun handleSubmit() {
        val email = binding.etEmail.text.toString().trim()
        val password = binding.etPassword.text.toString()

        binding.tvError.visibility = View.GONE

        when {
            email.isEmpty() || password.isEmpty() -> {
                showError("Please fill in all fields")
            }

            password.length < 6 -> {
                showError("Invalid credentials")
            }

            else -> {
                binding.btnSignIn.isEnabled = false
                binding.btnSignIn.text = "Signing In..."

                val request = LoginRequest(
                    email = email,
                    password = password
                )

                ApiClient.authService.login(request).enqueue(object : Callback<AuthResponse> {
                    override fun onResponse(
                        call: Call<AuthResponse>,
                        response: Response<AuthResponse>
                    ) {
                        binding.btnSignIn.isEnabled = true
                        binding.btnSignIn.text = "Sign In"

                        if (response.isSuccessful && response.body() != null) {
                            val token = response.body()!!.token
                            val tokenManager = TokenManager(this@LoginActivity)
                            tokenManager.saveToken(token)

                            Toast.makeText(
                                this@LoginActivity,
                                "Login successful",
                                Toast.LENGTH_SHORT
                            ).show()

                            startActivity(Intent(this@LoginActivity, DashboardActivity::class.java))
                            finish()
                        } else {
                            showError("Invalid credentials")
                        }
                    }

                    override fun onFailure(call: Call<AuthResponse>, t: Throwable) {
                        binding.btnSignIn.isEnabled = true
                        binding.btnSignIn.text = "Sign In"
                        showError("Network error: ${t.message ?: "Please try again"}")
                    }
                })
            }
        }
    }

    private fun showError(message: String) {
        binding.tvError.text = message
        binding.tvError.visibility = View.VISIBLE
    }
}