import ButtonComponent from "@/src/components/Atoms/ButtonComponent";
import ImagePath from "@/src/constants/ImagePath";
import { router } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

export default function term_agrre() {
	const OnAgree = () => {
    router.push("/(auth)/login")
  };
	return (
		<SafeAreaView
			className="flex-1 justify-between items-center  "
			style={{
				paddingVertical: verticalScale(40),
				paddingHorizontal: scale(30),
			}}>
			<View className="items-center">
				<Text className="text-[25px] w-full font-semibold text-black">
					WelCome to Whatsapp
				</Text>
				<Image
					source={ImagePath.welcomeToImage}
					style={{ width: moderateScale(250), height: moderateScale(250) }}
				/>
				<Text className="text-center text-black text-[14px] mt-8">
					Read our <Text className="text-blue-600">Privacy Policy.</Text> Tap
					"Agree and Continue" to accpet the{" "}
					<Text className="text-blue-600">teams of service.</Text>
				</Text>
				<View style={{ width: moderateScale(300) }}>
					<ButtonComponent
						title="Agree and Continue"
						className="text-white"
						onPress={OnAgree}
					/>
				</View>
			</View>
			<View className="items-center  w-full">
				<Text className="text-[14px] text-[#867373]">From</Text>
				<Text
					className="text-[20px] w-full text-center font-semibold text-black"
					style={{ textTransform: "uppercase" }}>
					FaceBook
				</Text>
			</View>
		</SafeAreaView>
	);
}
