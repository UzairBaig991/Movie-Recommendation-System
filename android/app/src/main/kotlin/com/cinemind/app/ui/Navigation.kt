package com.cinemind.app.ui

import androidx.compose.runtime.Composable
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable

@Composable
fun CineNavHost(navController: NavHostController) {
    NavHost(navController = navController, startDestination = "login") {
        composable("login") { LoginScreen(onLoginSuccess = { navController.navigate("home") }) }
        composable("home") { HomeScreen(onSelectMovie = { id -> navController.navigate("details/$id") }) }
        composable("details/{movieId}") { backStackEntry ->
            val id = backStackEntry.arguments?.getString("movieId")?.toLongOrNull()
            if (id != null) MovieDetailsScreen(movieId = id)
        }
    }
}
