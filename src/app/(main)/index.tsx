import Call from "@/src/components/Atoms/Calls/Call";
import Chat from "@/src/components/Atoms/Chats/Chat";
import Status from "@/src/components/Atoms/Status/Status";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function index() {
	const [CurrentPage, setCurrentPage] = useState("Chats");

	const ActivePage = () => {
		switch (CurrentPage) {
			case "Chats":
				return <Chat />;
			case "Status":
				return <Status />;
			case "Call":
				return <Call />;
			default:
				return <Chat />;
		}
	};

	const WhatsAppHeader = () => {
		return (
			<View className="flex flex-row justify-between bg-[#008069] px-4 pt-2 pb-5">
				<Text className="text-white font-semibold text-[24px]">WhatsApp</Text>
				<View className="flex flex-row gap-3">
					<MaterialCommunityIcons
						name="dots-vertical"
						size={24}
						color="white"
					/>
					<AntDesign name="search1" size={24} color="white" />
				</View>
			</View>
		);
	};

	return (
		<SafeAreaView className="flex-1 ">
			{/* Set native Android status bar color */}
			<StatusBar style="dark" />

			<WhatsAppHeader />

			<View className="flex flex-row justify-between px-[10px] items-center bg-[#008069] gap-[10]">
				{["Chats", "Status", "Call"].map((item, index) => (
					<TouchableOpacity
						key={index}
						onPress={() => setCurrentPage(item)}
						className={`flex-1 pb-[15px] items-center ${
							item === CurrentPage ? "border-white border-b-[1px]" : ""
						}`}>
						<Text className="text-white font-semibold text-[16px] uppercase">
							{item}
						</Text>
					</TouchableOpacity>
				))}
			</View>

			{ActivePage()}
		</SafeAreaView>
	);
}
