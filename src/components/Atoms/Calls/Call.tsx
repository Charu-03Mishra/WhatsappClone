import ImagePath from "@/src/constants/ImagePath";
import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import MessageCard from "../MessageCard/MessageCard";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Feather from "@expo/vector-icons/Feather";

export default function Call() {
	const data = [
		{
			image: ImagePath.UesrImage,
			name: "Aryan ",
			message: "10 minutes ago",

			call: <FontAwesome5 name="phone" size={24} color="green" />,
			leftIcon: <Feather name="arrow-up-right" size={24} color="green" />,
		},
		{
			image: ImagePath.UesrImage,
			name: "Charu ",
			message: "13 minutes ago",
			call: <FontAwesome5 name="video" size={20} color="green" />,
			leftIcon: <Feather name="arrow-down-left" size={24} color="red" />,
		},
		{
			image: ImagePath.UesrImage,
			name: "Priyanka ",
			message: "9 minutes ago",
			call: <FontAwesome5 name="phone" size={20} color="green" />,
			leftIcon: <Feather name="arrow-up-right" size={20} color="green" />,
		},
		{
			image: ImagePath.UesrImage,
			name: "Praveen ",
			message: "Just know",
			call: <FontAwesome5 name="video" size={20} color="green" />,
			leftIcon: <Feather name="arrow-down-left" size={24} color="red" />,
		},

		{
			image: ImagePath.UesrImage,
			name: "Aditi ",
			message: "1 hours ago",
			call: <FontAwesome5 name="phone" size={20} color="green" />,
			leftIcon: <Feather name="arrow-up-right" size={20} color="green" />,
		},
		{
			image: ImagePath.UesrImage,
			name: "yashasvi ",
			message: "2:45 Pm ago",
			call: <FontAwesome5 name="video" size={20} color="green" />,
			leftIcon: <Feather name="arrow-down-left" size={20} color="red" />,
		},
		{
			image: ImagePath.UesrImage,
			name: "Priyansh ",
			message: "9:45 Pm ago",
			call: <FontAwesome5 name="phone" size={20} color="green" />,
			leftIcon: <Feather name="arrow-up-right" size={20} color="green" />,
		},
		{
			image: ImagePath.UesrImage,
			name: "Shanu ",
			message: "8:45 Pm ago",
			call: <FontAwesome5 name="video" size={20} color="green" />,
			leftIcon: <Feather name="arrow-down-left" size={20} color="red" />,
		},
		{
			image: ImagePath.UesrImage,
			name: "Anvi ",
			message: "9:45 Am ago",
			call: <FontAwesome5 name="phone" size={20} color="green" />,
			leftIcon: <Feather name="arrow-up-right" size={20} color="green" />,
		},
	];
	return (
		<>
			<View className="flex-1 gap-2">
				<FlatList
					data={data}
					renderItem={({ item }) => {
						return (
							<MessageCard
								name={item?.name}
								message={item.message}
								image={item.image}
								call={item.call}
								leftIcon={item.leftIcon}
							/>
						);
					}}
				/>
			</View>
		</>
	);
}
