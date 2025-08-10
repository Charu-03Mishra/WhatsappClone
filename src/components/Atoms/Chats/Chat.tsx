import ImagePath from "@/src/constants/ImagePath";
import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import MessageCard from "../MessageCard/MessageCard";

export default function Chat() {
	const data = [
		{
			image: ImagePath.UesrImage,
			name: "Aryan ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 1,
		},
		{
			image: ImagePath.UesrImage,
			name: "Charu ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 3,
		},
		{
			image: ImagePath.UesrImage,
			name: "Priyanka ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 8,
		},
		{
			image: ImagePath.UesrImage,
			name: "Praveen ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 5,
		},

		{
			image: ImagePath.UesrImage,
			name: "Aditi ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 10,
		},
		{
			image: ImagePath.UesrImage,
			name: "yashasvi ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 5,
		},
		{
			image: ImagePath.UesrImage,
			name: "Priyansh ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 8,
		},
		{
			image: ImagePath.UesrImage,
			name: "Shanu ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 11,
		},
		{
			image: ImagePath.UesrImage,
			name: "Anvi ",
			message: "hii",
			time: "3:40 pm",
			meaagesCount: 0,
		},
	];
	return (
		<>
			<FlatList
				data={data}
				renderItem={({ item }) => {
					return (
						<MessageCard
							name={item?.name}
							message={item.message}
							meaagesCount={item.meaagesCount}
							image={item.image}
							time={item.time}
						/>
					);
				}}
			/>
		</>
	);
}
