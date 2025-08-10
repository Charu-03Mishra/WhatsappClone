import ImagePath from "@/src/constants/ImagePath";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { verticalScale } from "react-native-size-matters";

export default function index() {
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		let loadingTimeout = setTimeout(() => {
			setIsLoading(true);

			setTimeout(() => {
				router.push("/(auth)/term_agrre");
			}, 3000);
		}, 2000);

		return () => {
			clearTimeout(loadingTimeout);
		};
	}, []);
	return (
		<SafeAreaView
			className="flex-1  items-center justify-between "
			style={{ paddingVertical: verticalScale(50) }}>
			<View></View>
			<View className="items-center gap-2">
				<Image
					source={ImagePath.logo}
					resizeMode="contain"
					className="w-28 h-16"
				/>
				<Text className="text-[30px] text-black font-semibold">Whatsapp</Text>
			</View>
			<View
				className="items-center justify-end "
				style={{
					height: verticalScale(80),
				}}>
				{isLoading ? (
					<>
						<ActivityIndicator size={45} color={"#0CCC83"} />
						<Text className="text-[22px] font-medium text-[#00A884] mt-2">
							Loading.....
						</Text>
					</>
				) : (
					<>
						<Text className="text-[14px] text-[#867373]">From</Text>
						<Text className="text-[20px] text-black">FaceBook</Text>
					</>
				)}
			</View>
		</SafeAreaView>
	);
}
