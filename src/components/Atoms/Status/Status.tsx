import ImagePath from "@/src/constants/ImagePath";
import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import MessageCard from "../MessageCard/MessageCard";
import Entypo from "@expo/vector-icons/Entypo";

export default function Staus() {
	const data = [
		{
			image: ImagePath.UesrImage,
			name: "Aryan ",
			message: "10 minutes ago",
		},
		{
			image: ImagePath.UesrImage,
			name: "Charu ",
			message: "13 minutes ago",
		},
		{
			image: ImagePath.UesrImage,
			name: "Priyanka ",
			message: "9 minutes ago",
		},
		{
			image: ImagePath.UesrImage,
			name: "Praveen ",
			message: "Just know",
		},

		{
			image: ImagePath.UesrImage,
			name: "Aditi ",
			message: "1 hours",
		},
		{
			image: ImagePath.UesrImage,
			name: "yashasvi ",
			message: "2:45 Pm",
		},
		{
			image: ImagePath.UesrImage,
			name: "Priyansh ",
			message: "9:45 Pm",
		},
		{
			image: ImagePath.UesrImage,
			name: "Shanu ",
			message: "8:45 Pm",
		},
		{
			image: ImagePath.UesrImage,
			name: "Anvi ",
			message: "9:45 Asm",
		},
	];
	return (
		<>
			<View className="flex-1 gap-2">
				<MessageCard
					name={"Charu"}
					message={"Tap to add status Update"}
					image={ImagePath.UesrImage}
					logoComponet={
						<View
							style={{
								width: moderateScale(20),
								height: moderateScale(20),
								borderRadius: moderateScale(50),
								backgroundColor: "#008069",
								position: "absolute",
								bottom: verticalScale(-1),
								right: scale(-1),
								borderWidth: 2,
								borderStartColor: "black",
							}}>
							<Entypo name="plus" size={16} color="black" />
						</View>
					}
				/>

				<FlatList
					data={data}
					renderItem={({ item }) => {
						return (
							<MessageCard
								name={item?.name}
								message={item.message}
								image={item.image}
							/>
						);
					}}
				/>
			</View>
		</>
	);
}
