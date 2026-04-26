import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors } from '../../constants/Colors'
import { collection, getDocs, limit, query } from 'firebase/firestore'
import { db } from '../../configs/FirebaseConfig'
import PopularBusinessCard from './PopularBusinessCard'

export default function PopularBusiness() {

    const [businessList, setBusinessList] = useState([]);

    useEffect(() => {
        GetBusinessList();
    }, []);

    const GetBusinessList = async () => {
        try {
            const q = query(collection(db, 'BusinessList'), limit(10));
            const querySnapshot = await getDocs(q);

            let tempList = [];

            querySnapshot.forEach((doc) => {
                tempList.push({ id: doc.id, ...doc.data() });
            });

            setBusinessList(tempList);

        } catch (error) {
            console.log("Error fetching businesses:", error);
        }
    };

    return (
        <View>
            <View style={{
                paddingLeft: 20,
                paddingRight: 20,
                marginBottom: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 20,
            }}>
                <Text style={{
                    fontSize: 20,
                    fontFamily: 'outfit-bold',
                }}>
                    Popular Business
                </Text>

                <Text style={{
                    color: Colors.PRIMARY,
                    fontFamily: 'outfit-medium'
                }}>
                    View All
                </Text>
            </View>

            <FlatList
                data={businessList}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id} // ✅ FIXED
                renderItem={({ item }) => (
                    <PopularBusinessCard business={item} />
                )}
            />
        </View>
    )
}