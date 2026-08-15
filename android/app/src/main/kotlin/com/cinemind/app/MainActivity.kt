package com.cinemind.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import androidx.navigation.compose.rememberNavController
import com.cinemind.app.ui.CineNavHost


class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
                MaterialTheme {
                    Surface {
                        val navController = rememberNavController()
                        CineNavHost(navController = navController)
                    }
                }
        }
    }

    @Preview
    @Composable
    fun PreviewMain() {
        MaterialTheme { Surface { Text("Preview") } }
    }
}
