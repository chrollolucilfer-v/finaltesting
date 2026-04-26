import { View, Text, FlatList } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useUser } from '@clerk/clerk-expo'
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../configs/FirebaseConfig';
import BusinessListCard from '../../components/Explore/BusinessListCard'
import { useNavigation } from 'expo-router';

export default function MyBusiness() {

    const { user } = useUser();
    const [businessList, setBusinessList] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation();

    useEffect(() => {
        navigation.setOptions({
            headerShown: true,
            headerTitle: 'My Business',
            headerBackTitle: 'Profile',
        });

        if (user) {
            GetUserBusiness();
        }
    }, [user]);

    const GetUserBusiness = async () => {
        setLoading(true);

        try {
            const q = query(
                collection(db, 'BusinessList'),
                where('userEmail', '==', user?.primaryEmailAddress?.emailAddress)
            );

            const querySnapshot = await getDocs(q);

            let tempList = [];

            querySnapshot.forEach((doc) => {
                tempList.push({ id: doc.id, ...doc.data() });
            });

            setBusinessList(tempList);

        } catch (error) {
            console.log("Error fetching businesses:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{
                fontFamily: 'outfit-bold',
                fontSize: 30
            }}>
                My Business
            </Text>

            <FlatList
                data={businessList}
                keyExtractor={(item) => item.id}
                onRefresh={GetUserBusiness}
                refreshing={loading}
                renderItem={({ item }) => (
                    <BusinessListCard business={item} />
                )}
            />
        </View>
    )
}