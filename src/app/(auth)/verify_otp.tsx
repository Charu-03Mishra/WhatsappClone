import ButtonComponent from "@/src/components/Atoms/ButtonComponent";
import { storage } from "@/src/utills/utills";
import OTPInput from "@codsod/react-native-otp-input";
import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import React, { useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";
export default function verify_otp() {
	const [otp, setOTP] = useState("");
	const BackToLogin = () => {
		router.push("/(auth)/login");
	};
	const VerifyButton = () => {
		router.push("/(main)")
	};
	return (
		<SafeAreaView
			className="flex-1 justify-between items-center "
			style={{
				paddingVertical: verticalScale(20),
				paddingHorizontal: scale(20),
			}}>
			<View className="flex flex-row items-center w-full gap-3">
				<Text onPress={BackToLogin}>
					<AntDesign name="arrowleft" size={16} color="black" />
				</Text>
				<Text className="text-[16px] font-semibold text-black">
					Enter Your Code
				</Text>
			</View>
			<View className="w-full">
				<Text className="text-[14px] text-center font-medium text-black">
					Code has been send to + 91 11******91
				</Text>
				<View className="mt-10">
					<OTPInput
						length={4}
						onOtpComplete={(txt: string) => setOTP(txt)}
						inputStyle={{ borderColor: "black", borderRadius: 10 }}
					/>
				</View>
				<Text className="text-[14px] text-center font-medium text-black mt-10">
					Resend Code in <Text className="text-[#002AC0]">56s</Text>
				</Text>
			</View>
			<View className="w-full">
				<ButtonComponent
					title="Verify"
					className="text-white px-5"
					onPress={VerifyButton}
				/>
			</View>
		</SafeAreaView>
	);
}
