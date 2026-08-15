package com.cinemind.app.ui

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun HomeScreen(onSelectMovie: (Long) -> Unit) {
    val sample = remember { List(10) { index -> Pair(1000L + index, "Sample Movie #${index+1}") } }
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Home - Recommended")
        Spacer(modifier = Modifier.height(12.dp))
        LazyColumn {
            items(sample) { item ->
                Column(modifier = Modifier.fillMaxWidth().padding(8.dp).clickable { onSelectMovie(item.first) }) {
                    Text(item.second)
                }
            }
        }
    }
}
