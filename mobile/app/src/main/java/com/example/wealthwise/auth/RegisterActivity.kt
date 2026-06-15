package com.example.wealthwise.auth

import android.content.Intent
import android.graphics.PorterDuff
import android.os.Bundle
import android.text.Editable
import android.text.TextWatcher
import android.view.View
import androidx.appcompat.app.AppCompatActivity
import com.example.wealthwise.dashboard.DashboardActivity
import com.example.wealthwise.databinding.ActivityRegisterBinding
import com.example.wealthwise.network.ApiClient
import com.example.wealthwise.network.AuthResponse
import com.example.wealthwise.network.RegisterRequest
import com.example.wealthwise.utils.TokenManager
import android.widget.Toast
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class RegisterActivity : AppCompatActivity() {

    private lateinit var binding: ActivityRegisterBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        binding = ActivityRegisterBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnCreateAccount.setOnClickListener {
            handleSubmit()
        }

        binding.tvSignIn.setOnClickListener {
            startActivity(Intent(this, LoginActivity::class.java))
        }

        binding.etPassword.addTextChangedListener(object : TextWatcher {

            override fun afterTextChanged(s: Editable?) {
                updatePasswordStrength(s.toString())
            }

            override fun beforeTextChanged(
                s: CharSequence?,
                start: Int,
                count: Int,
                after: Int
            ) {}

            override fun onTextChanged(
                s: CharSequence?,
                start: Int,
                before: Int,
                count: Int
            ) {}
        })
    }

    private fun updatePasswordStrength(password: String) {

        val result = getPasswordStrength(password)

        binding.passwordStrengthBar.progress = result.strength

        binding.tvPasswordStrength.text =
            if (password.isEmpty()) "" else "Password strength: ${result.text}"

        binding.tvPasswordStrength.setTextColor(result.color)

        binding.passwordStrengthBar.progressDrawable.setColorFilter(
            result.color,
            PorterDuff.Mode.SRC_IN
        )
    }

    private fun getPasswordStrength(password: String): PasswordStrength {

        return when {
            password.isEmpty() -> PasswordStrength(0, "", getColor(android.R.color.darker_gray))

            password.length < 6 -> PasswordStrength(
                33,
                "Weak",
                getColor(android.R.color.holo_red_light)
            )

            password.length < 10 -> PasswordStrength(
                66,
                "Medium",
                getColor(android.R.color.holo_orange_light)
            )

            else -> PasswordStrength(
                100,
                "Strong",
                getColor(android.R.color.holo_green_light)
            )
        }
    }

    private fun handleSubmit() {
        val name = binding.etName.text.toString().trim()
        val email = binding.etEmail.text.toString().trim()
        val password = binding.etPassword.text.toString()
        val confirmPassword = binding.etConfirmPassword.text.toString()

        binding.tvError.visibility = View.GONE

        when {
            name.isEmpty() || email.isEmpty() || password.isEmpty() || confirmPassword.isEmpty() -> {
                showError("Please fill in all fields")
            }

            password.length < 6 -> {
                showError("Password must be at least 6 characters")
            }

            password != confirmPassword -> {
                showError("Passwords do not match")
            }

            else -> {
                binding.btnCreateAccount.isEnabled = false
                binding.btnCreateAccount.text = "Creating Account..."

                val request = RegisterRequest(
                    username = name,
                    email = email,
                    password = password
                )

                ApiClient.authService.register(request).enqueue(object : Callback<AuthResponse> {
                    override fun onResponse(
                        call: Call<AuthResponse>,
                        response: Response<AuthResponse>
                    ) {
                        binding.btnCreateAccount.isEnabled = true
                        binding.btnCreateAccount.text = "Create Account"

                        if (response.isSuccessful && response.body() != null) {
                            val token = response.body()!!.token
                            val tokenManager = TokenManager(this@RegisterActivity)
                            tokenManager.saveToken(token)

                            Toast.makeText(
                                this@RegisterActivity,
                                "Registration successful",
                                Toast.LENGTH_SHORT
                            ).show()

                            startActivity(Intent(this@RegisterActivity, DashboardActivity::class.java))
                            finish()
                        } else {
                            showError("Registration failed")
                        }
                    }

                    override fun onFailure(call: Call<AuthResponse>, t: Throwable) {
                        binding.btnCreateAccount.isEnabled = true
                        binding.btnCreateAccount.text = "Create Account"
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

    data class PasswordStrength(
        val strength: Int,
        val text: String,
        val color: Int
    )
}