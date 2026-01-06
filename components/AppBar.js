import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AppBar({ title }) {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>{title}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		height: 56,
		backgroundColor: "#1976D2",
		justifyContent: "center",
		paddingHorizontal: 16,
	},
	title: {
		color: "#fff",
		fontSize: 18,
		fontWeight: "600",
	},
});
