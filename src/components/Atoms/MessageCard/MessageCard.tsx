import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import ImagePath from "@/src/constants/ImagePath";

export default function MessageCard({
	name,
	message,
	time,
	image,
	meaagesCount,
	logoComponet,
	call,
	leftIcon,
}: any) {
	return (
		<TouchableOpacity
			activeOpacity={0.8}
			style={{
				paddingVertical: verticalScale(10),
				paddingHorizontal: scale(10),
				flexDirection: "row",
				alignItems: "center",
				justifyContent: "space-between",
			}}>
			<View style={{ flexDirection: "row", alignItems: "center", gap: 18 }}>
				<View>
					<Image
						source={image}
						style={{
							width: moderateScale(53),
							height: moderateScale(53),
							borderRadius: moderateScale(53),
							borderColor: "gray",
							borderWidth: 2,
						}}
					/>
					{logoComponet}
				</View>

				<View className="gap-1">
					<Text style={{ fontSize: 15, fontWeight: "bold", color: "black" }}>
						{name}
					</Text>
					<View className="flex flex-row gap-2">
						{leftIcon}

						<Text style={{ fontSize: 13, fontWeight: "400", color: "gray" }}>
							{message}
						</Text>
					</View>
				</View>
			</View>
			<View style={{ alignItems: "flex-end", gap: 7 }}>
				<Text style={{ fontSize: 13, fontWeight: "bold", color: "gray" }}>
					{time}
				</Text>
				{!!meaagesCount && (
					<View
						style={{
							width: moderateScale(22),
							height: moderateScale(22),
							borderRadius: moderateScale(22),
							backgroundColor: "#036A01",
							justifyContent: "center",
							alignItems: "center",
						}}>
						<Text
							style={{
								fontSize: 10,
								fontWeight: "bold",
								color: "white",
							}}>
							{meaagesCount}
						</Text>
					</View>
				)}
				{call}
			</View>
		</TouchableOpacity>
	);
}
