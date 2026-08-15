package com.cinemind.app.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun MovieDetailsScreen(movieId: Long) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Movie Details")
        Spacer(modifier = Modifier.height(8.dp))
        Text("Movie ID: $movieId")
        Spacer(modifier = Modifier.height(12.dp))
        Text("(Details would be loaded from the backend via Retrofit)")
    }
}
