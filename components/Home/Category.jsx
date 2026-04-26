import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors } from '../../constants/Colors'
import { collection, getDocs, query } from 'firebase/firestore'
import CategoryItem from './CategoryItem'
import { useRouter } from 'expo-router'
import { db } from "../../configs/FirebaseConfig";

export default function Category({ explore = false, onCategorySelect }) {

    const [categoryList, setCategoryList] = useState([]);
    const router = useRouter();

    useEffect(() => {
        GetCategoryList();
    }, []);

    const GetCategoryList = async () => {
        try {
            const q = query(collection(db, 'Category'));
            const querySnapshot = await getDocs(q);

            let tempList = [];

            querySnapshot.forEach((doc) => {
                tempList.push(doc.data());
            });

            setCategoryList(tempList);

        } catch (error) {
            console.log("Error fetching categories:", error);
        }
    };

    const onCategoryPressHandler = (item) => {
        if (!explore) {
            router.push('/businesslist/' + item.name);
        } else {
            onCategorySelect(item.name);
        }
    };

    return (
        <View>
            {!explore && (
                <View style={{
                    padding: 20,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 10,
                }}>
                    <Text style={{
                        fontSize: 20,
                        fontFamily: 'outfit-bold',
                    }}>
                        Category
                    </Text>
                    <Text style={{
                        color: Colors.PRIMARY,
                        fontFamily: 'outfit-medium'
                    }}>
                        View All
                    </Text>
                </View>
            )}

            <FlatList
                data={categoryList}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => index.toString()} // ✅ FIXED
                style={{
                    marginLeft: 20,
                    marginTop: -15
                }}
                renderItem={({ item }) => (
                    <CategoryItem
                        category={item}
                        onCategoryPress={() =>
                            onCategoryPressHandler(item)
                        }
                    />
                )}
            />
        </View>
    )
}