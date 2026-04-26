import { View, FlatList } from 'react-native'
import React from 'react'
import BusinessListCard from './BusinessListCard';

export default function ExploreBusinessList({ businessList }) {
    return (
        <FlatList
            data={businessList}
            keyExtractor={(item) => item.id} // ✅ FIXED
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 200 }}
            renderItem={({ item }) => (
                <BusinessListCard business={item} />
            )}
        />
    )
}