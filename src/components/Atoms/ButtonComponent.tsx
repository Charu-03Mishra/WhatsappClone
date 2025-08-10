import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

export default function ButtonComponent({ title, className, onPress }: any) {
	return (
		<TouchableOpacity
			onPress={onPress}
			activeOpacity={0.8}
			style={{
				paddingHorizontal: scale(10),
				width: "100%",
				paddingVertical: verticalScale(10),
				backgroundColor: "#00A884",
				borderRadius: moderateScale(5),
				marginTop: 50,
				alignItems: "center",
			}}>
			<Text className={`${className}`}>{title}</Text>
		</TouchableOpacity>
	);
}
