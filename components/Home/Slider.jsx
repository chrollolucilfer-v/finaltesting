import { View, Text, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { collection, getDocs, query } from 'firebase/firestore'
import { db } from '../../configs/FirebaseConfig'

export default function Slider() {

    const [sliderList, setSliderList] = useState([]);

    useEffect(() => {
        GetSliderList();
    }, []);

    const GetSliderList = async () => {
        try {
            const q = query(collection(db, 'Slider'));
            const querySnapshot = await getDocs(q);

            let tempList = [];

            querySnapshot.forEach((doc) => {
                tempList.push(doc.data());
            });

            setSliderList(tempList);

        } catch (error) {
            console.log("Error fetching slider:", error);
        }
    };

    return (
        <View>
            <Text style={{
                fontFamily: 'outfit-bold',
                fontSize: 20,
                paddingLeft: 20,
                paddingTop: 20,
                marginBottom: 5
            }}>
                #Special for you
            </Text>

            <FlatList
                data={sliderList}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => index.toString()} // ✅ FIXED
                style={{ paddingLeft: 20 }}
                renderItem={({ item }) => (
                    <Image
                        source={
                            item?.imageUrl
                                ? { uri: item.imageUrl }
                                : require('./../../assets/images/placeholder.png')
                        }
                        style={{
                            width: 300,
                            height: 150,
                            borderRadius: 15,
                            marginRight: 15
                        }}
                    />
                )}
            />
        </View>
    )
}