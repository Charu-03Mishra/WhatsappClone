import { Stack } from "expo-router";
import React from "react";

export default function MainStack() {
	return (
		<Stack screenOptions={{headerShown:false}}>
			<Stack.Screen name="index"  />
		</Stack>
	);
}
