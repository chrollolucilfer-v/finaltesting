import { View, Text, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams, useNavigation } from 'expo-router'
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../configs/FirebaseConfig';
import BusinessListCard from '../../components/BusinessList/BusinessListCard';
import { Colors } from '../../constants/Colors';

export default function BusinessListByCategory() {

    const navigation = useNavigation();
    const { category } = useLocalSearchParams();

    const [businessList, setBusinessList] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (category) {
            navigation.setOptions({
                headerShown: true,
                headerTitle: category,
                headerBackTitle: 'Back'
            });
            getBusinessList();
        }
    }, [category]);

    const getBusinessList = async () => {
        setLoading(true);

        try {
            const q = query(
                collection(db, 'BusinessList'),
                where("category", '==', category)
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
        <View>
            {businessList.length > 0 && !loading ? (
                <FlatList
                    data={businessList}
                    keyExtractor={(item) => item.id}
                    onRefresh={getBusinessList}
                    refreshing={loading}
                    renderItem={({ item }) => (
                        <BusinessListCard business={item} />
                    )}
                />
            ) : loading ? (
                <ActivityIndicator
                    style={{ marginTop: '60%' }}
                    size="large"
                    color={Colors.PRIMARY}
                />
            ) : (
                <Text style={{
                    fontSize: 20,
                    fontFamily: 'outfit-bold',
                    color: Colors.GRAY,
                    textAlign: 'center',
                    marginTop: '50%'
                }}>
                    No Business Found
                </Text>
            )}
        </View>
    )
}