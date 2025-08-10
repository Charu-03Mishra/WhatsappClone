import ButtonComponent from "@/src/components/Atoms/ButtonComponent";
import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import CountryPicker from "react-native-country-picker-modal";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";

export default function login() {
	const [isVisible, setIsVisibel] = useState(false);
	const [countryName, setCountryName] = useState("India");
	const [countryCode, setCountryCode] = useState("+ 91");
	const onNext = () => {
		router.push("/(auth)/verify_otp");
	};
	return (
		<SafeAreaView
			className="flex-1 justify-between items-center "
			style={{
				paddingVertical: verticalScale(50),
				paddingHorizontal: scale(27),
			}}>
			<View className="gap-14">
				<View className="gap-5">
					<Text className="text-black text-[20px] text-center font-bold ">
						Enter Your Phone Number
					</Text>
					<Text className="text-black text-[12px] text-center font-medium ">
						Whatsapp will need to verify your Phone Number.
						<Text className="text-[#002AC0] text-[12px] text-center font-medium ">
							{" "}
							What's my Number?
						</Text>
					</Text>
				</View>
				<View className="">
					{/* Country Selector Header */}
					<TouchableOpacity
						className="flex flex-row items-center justify-between pb-4"
						onPress={() => setIsVisibel(true)}>
						<View />
						<Text className="text-[16px] font-bold text-black">
							{countryName}
						</Text>
						<AntDesign name="caretdown" size={14} color="black" />
					</TouchableOpacity>

					{/* Green Divider */}
					<View className="w-full h-[2px] bg-[#05AA82] mb-4" />

					{/* Phone Input Section */}
					<View className="flex flex-row items-end gap-x-5">
						{/* Country Code */}
						<View className="pb-1">
							<Text className="font-semibold text-[16px] text-black">
								{countryCode}
							</Text>
							<View className="h-[2px] bg-[#05AA82] mt-[8px]" />
						</View>

						{/* Phone Input */}
						<View className="flex-1 pb-1">
							<TextInput
								placeholder="Enter Your Number"
								keyboardType="phone-pad"
								className=" py-0 tfont-semibold text-[16px] text-black"
							/>
							<View className="w-full h-[2px] bg-[#05AA82] mt-[8px]" />
						</View>
					</View>
				</View>
			</View>
			{isVisible && (
				<CountryPicker
					visible={true}
					onClose={() => setIsVisibel(false)}
					onSelect={(e: any) => {
						setCountryCode(`+ ${e.callingCode[0]} `);
						setCountryName(e.name);
					}}
				/>
			)}

			<View>
				<ButtonComponent
					title="Next"
					className="text-white px-5"
					onPress={onNext}
				/>
			</View>
		</SafeAreaView>
	);
}
