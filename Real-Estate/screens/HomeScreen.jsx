import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import Header from "../components/Header";
import LocationTags from "../components/LocationTags";
import LocationTags2 from "../components/LocationTags2";
import PopularPlaces from "../components/PopularPlaces";
import React, { useState } from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';


const options = [
  { id: "1", title: "Buy", icon: "home" },
  { id: "2", title: "Rent", icon: "apartment" },
  { id: "3", title: "Agent", icon: "person" },
  { id: "4", title: "Sell", icon: "sell" },
];





const HomeScreen = () => {

      const [selected, setSelected] = useState("1");

  const renderItem = ({ item }) => {
    const isActive = selected === item.id;
   return (
 <TouchableOpacity
  style={[styles.item, isActive && styles.activeItem]}
  onPress={() => setSelected(item.id)}
>
  {/* Icon inside square with rounded border */}
  <View style={[styles.iconBox, isActive && styles.activeIconBox]}>
    {item.id === 1 ? (
      <Feather name="dollar-sign" size={20} color={isActive ? "#fff" : "#FF6D17"} />
    ) : item.id === 2 ? (
      <Entypo name="key" size={20} color={isActive ? "#fff" : "#FF6D17"} />
    ) : (
      <MaterialIcons name={item.icon} size={20} color={isActive ? "#fff" : "#FF6D17"} />
    )}
  </View>

  {/* Text */}
  <Text style={[styles.itemText, { color: isActive ? "#fff" : "#000" }]}>
    {item.title}
  </Text>
</TouchableOpacity>


);

  };

  return (
    <View style={{ flex: 1 }}>
      {/* Custom Header */}
      <Header />

      {/* Scrollable Content */}
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content}>

          {/* Parent View 1 */}
          <ImageBackground
            source={require("../assets/images/SkyScrapper.png")}
            style={styles.PView1}
            imageStyle={styles.backgroundImage}
            blurRadius={5}
          >
            {/* Child View 1 */}
            <View style={styles.CView1}>
              <Text style={styles.PropertyTxt}>Property In China</Text>
            </View>

            {/* Child View 2 */}
            <View style={styles.CView2}>
            <FlatList
        data={options}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10 }}
      />
            </View>

            {/* Child View 3 */}
          <View style={styles.CView3}>
  <View style={styles.inputBox}>
    {/* Left Search Icon */}
    <Feather name="search" size={24} color="black" style={{ marginRight: 8 }} />

    {/* Middle Text Input */}
    <TextInput
      placeholder="Select Locality for Buy"
      placeholderTextColor="#72777A"
      style={styles.textInput}
    />

    {/* Right Location + Arrow */}
    <View style={styles.locationBox}>
      <Text style={styles.locationText}>Chennai</Text>
      <MaterialIcons name="keyboard-arrow-down" size={24} color="#FF6D17" />
    </View>
  </View>
</View>

          </ImageBackground>

          {/* Parent View 2 */}
          <View style={styles.PView2}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Residential Properties</Text>
        </View>


        {/*  View 2 child 2 */}
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      
      
      {/* Item 1 */}
        <View style={styles.V2C2}>
            <View>
               <Image
  source={require("../assets/images/Residential flats.png")}
 style={styles.ResImage}  
       
/>

                <Text style={styles.txt6647}>6647</Text>
                <Text style={styles.txtRes}>Residential Flats</Text>
            </View>
        </View>


      {/* Item 2 */}
        <View style={styles.V2C2}>
            <View>
               <Image
  source={require("../assets/images/Residential flats.png")}
 style={styles.ResImage}  
       
/>

                <Text style={styles.txt6647}>6647</Text>
                <Text style={styles.txtRes}>Residential Flats</Text>
            </View>
        </View>


      {/* Item 3 */}
        <View style={styles.V2C2}>
            <View>
               <Image
  source={require("../assets/images/Residential flats.png")}
 style={styles.ResImage}  
       
/>

                <Text style={styles.txt6647}>6647</Text>
                <Text style={styles.txtRes}>Residential Flats</Text>
            </View>
        </View>


      {/* Item 4 */}
        <View style={styles.V2C2}>
            <View>
               <Image
  source={require("../assets/images/Residential flats.png")}
 style={styles.ResImage}  
       
/>

                <Text style={styles.txt6647}>6647</Text>
                <Text style={styles.txtRes}>Residential Flats</Text>
            </View>
        </View>






         </ScrollView>

        {/*  View 2 child 3 */}
        <View style={styles.V2C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>

          {/* Parent View 3 */}
            <View style={styles.PView3}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Commercial Properties</Text>
        </View>


        {/*  View 2 child 2 */}
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      
      
      {/* Item 1 */}
        <View style={styles.V3C2}>
            <View style={{flexDirection:"row", gap:12}}>
               <Image
  source={require("../assets/images/Farmland.png")}
 style={styles.FarmLand}  
       
/>

            <View style={{ flexDirection:"column",justifyContent: "center",alignItems: "center",  }}>
                    <Text style={styles.txt664}>Farm land</Text>
                <Text style={styles.txtexplore}>Explore</Text>
            </View>
            </View>
        </View>


      {/* Item 2 */}
         <View style={styles.V3C21}>
            <View style={{flexDirection:"row", gap:12}}>
               <Image
  source={require("../assets/images/pngwing.png")}
 style={styles.FarmLand}  
       
/>

            <View style={{ flexDirection:"column",justifyContent: "center",alignItems: "center",  }}>
                    <Text style={styles.txt664}>Farm land</Text>
                <Text style={styles.txtexplore}>Explore</Text>
            </View>
            </View>
        </View>

      {/* Item 3 */}
        <View style={styles.V3C2}>
            <View style={{flexDirection:"row", gap:12}}>
               <Image
  source={require("../assets/images/Farmland.png")}
 style={styles.FarmLand}  
       
/>

            <View style={{ flexDirection:"column",justifyContent: "center",alignItems: "center",  }}>
                    <Text style={styles.txt664}>Farm land</Text>
                <Text style={styles.txtexplore}>Explore</Text>
            </View>
            </View>
        </View>

      {/* Item 4 */}
        <View style={styles.V3C21}>
            <View style={{flexDirection:"row", gap:12}}>
               <Image
  source={require("../assets/images/pngwing.png")}
 style={styles.FarmLand}  
       
/>

            <View style={{ flexDirection:"column",justifyContent: "center",alignItems: "center",  }}>
                    <Text style={styles.txt664}>Farm land</Text>
                <Text style={styles.txtexplore}>Explore</Text>
            </View>
            </View>
        </View>






         </ScrollView>

        {/*  View 2 child 3 */}
        <View style={styles.V2C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>


          {/* Parent View 4 */}
             <View style={styles.PView4}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Choose Your BHK Type</Text>
        </View>


        {/*  View 2 child 2 */}
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      
      
      {/* Item 1 */}
    <View style={styles.V4C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>1 Rk</Text>
                <Text style={styles.txtpropNum}>43 + Properties</Text>
          
            </View>
        </View>


      {/* Item 2 */}
         <View style={styles.V4C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>1 Rk</Text>
                <Text style={styles.txtpropNum}>43 + Properties</Text>
          
            </View>
        </View>

      {/* Item 3 */}
        <View style={styles.V4C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>1 Rk</Text>
                <Text style={styles.txtpropNum}>43 + Properties</Text>
          
            </View>
        </View>

      {/* Item 4 */}
        <View style={styles.V4C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>1 Rk</Text>
                <Text style={styles.txtpropNum}>43 + Properties</Text>
          
            </View>
        </View>






         </ScrollView>

        {/*  View 2 child 3 */}
        <View style={styles.V4C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>

          {/* Parent View 5 */}
              <View style={styles.PView3}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Top Localities in Chennai</Text>
        </View>


        {/*  View 2 child 2 */}
        <LocationTags/>

        {/*  View 2 child 3 */}
        <View style={styles.V5C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>


          {/* Parent View 6 */}
             <View style={styles.PView6}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Premium Projects in Chennai</Text>
        </View>


        {/*  View 6 child 2 */}
         <View style={{}} >
      
      
      {/* Item 1 */}
    <View style={styles.V6C2}>  
             

    <View style={{ flexDirection:"row",justifyContent: "center", gap:12  }}>
            <View>
            <Image
  source={require("../assets/images/Port.png")}
 style={styles.PortImage}  
       
/>
            </View>                 
            <View>
            <Text style={{fontWeight:"500", paddingBottom:10, }}>Ongoing Projects</Text>
            <Text style={{fontWeight:"600",paddingBottom:5,}}>JSN ENCLAVE</Text>
            <Text style={{color:"#6A7380",paddingBottom:10,}}>Maraimalai Nagar, Chenai</Text>
            <Text style={{fontWeight:"500",paddingBottom:15,}}>Residential Plots</Text>
            <Text style={{color:"#FF6D17", fontSize:18}}>Call for Price</Text>
            
            </View>                 

            </View>
        </View>


  
      {/* Item 2 */}
    <View style={styles.V6C2}>  
             

    <View style={{ flexDirection:"row",justifyContent: "center", gap:12  }}>
            <View>
            <Image
  source={require("../assets/images/Port.png")}
 style={styles.PortImage}  
       
/>
            </View>                 
            <View>
            <Text style={{fontWeight:"500", paddingBottom:10, }}>Ongoing Projects</Text>
            <Text style={{fontWeight:"600",paddingBottom:5,}}>JSN ENCLAVE</Text>
            <Text style={{color:"#6A7380",paddingBottom:10,}}>Maraimalai Nagar, Chenai</Text>
            <Text style={{fontWeight:"500",paddingBottom:15,}}>Residential Plots</Text>
            <Text style={{color:"#FF6D17", fontSize:18}}>Call for Price</Text>
            
            </View>                 

            </View>
        </View>


  
      {/* Item 3 */}
    <View style={styles.V6C2}>  
             

    <View style={{ flexDirection:"row",justifyContent: "center", gap:12  }}>
            <View>
            <Image
  source={require("../assets/images/Port.png")}
 style={styles.PortImage}  
       
/>
            </View>                 
            <View>
            <Text style={{fontWeight:"500", paddingBottom:10, }}>Ongoing Projects</Text>
            <Text style={{fontWeight:"600",paddingBottom:5,}}>JSN ENCLAVE</Text>
            <Text style={{color:"#6A7380",paddingBottom:10,}}>Maraimalai Nagar, Chenai</Text>
            <Text style={{fontWeight:"500",paddingBottom:15,}}>Residential Plots</Text>
            <Text style={{color:"#FF6D17", fontSize:18}}>Call for Price</Text>
            
            </View>                 

            </View>
        </View>


  

         </View>

        {/*  View 2 child 3 */}
        <View style={styles.V4C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>

          {/* Parent View 7 */}
            <View style={styles.PView7}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Real Estate Service in Chennai</Text>
        </View>


        {/*  View 2 child 2 */}
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      
      
      {/* Item 1 */}
        <View style={styles.V7C2}>
            <View style={{flexDirection:"column", }}>
            

              <View style={{paddingBottom:12,}}>
                 <MaterialIcons name="person-outline" size={30} color="black" />
              </View>
                <Text style={{fontWeight:"700", fontSize:16, paddingBottom:6, }} >Agent / Brokers</Text>
                <Text style={{color:"#6A7380"}} >Here are hustle-free solutions! buy-sell-rent your proerty</Text>
               
          
            </View>
        </View>


  
      {/* Item 2 */}
        <View style={styles.V7C2}>
            <View style={{flexDirection:"column", }}>
            

              <View style={{paddingBottom:12,}}>
                 <MaterialIcons name="person-outline" size={30} color="black" />
              </View>
                <Text style={{fontWeight:"700", fontSize:16, paddingBottom:6, }} >Agent / Brokers</Text>
                <Text style={{color:"#6A7380"}} >Here are hustle-free solutions! buy-sell-rent your proerty</Text>
               
          
            </View>
        </View>


  
      {/* Item 3 */}
        <View style={styles.V7C2}>
            <View style={{flexDirection:"column", }}>
            

              <View style={{paddingBottom:12,}}>
                 <MaterialIcons name="person-outline" size={30} color="black" />
              </View>
                <Text style={{fontWeight:"700", fontSize:16, paddingBottom:6, }} >Agent / Brokers</Text>
                <Text style={{color:"#6A7380"}} >Here are hustle-free solutions! buy-sell-rent your proerty</Text>
               
          
            </View>
        </View>


  
      {/* Item 4 */}
        <View style={styles.V7C2}>
            <View style={{flexDirection:"column", }}>
            

              <View style={{paddingBottom:12,}}>
                 <MaterialIcons name="person-outline" size={30} color="black" />
              </View>
                <Text style={{fontWeight:"700", fontSize:16, paddingBottom:6, }} >Agent / Brokers</Text>
                <Text style={{color:"#6A7380"}} >Here are hustle-free solutions! buy-sell-rent your proerty</Text>
               
          
            </View>
        </View>


  





         </ScrollView>

        {/*  View 2 child 3 */}
        <View style={styles.V2C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>

          {/* Parent View 8 */}
               <View style={styles.PView4}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Top Real Estate Agents in Chennai</Text>
        </View>


        {/*  View 2 child 2 */}
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      
      
      {/* Item 1 */}
    <View style={styles.V8C2}>  
        <View style={{flexDirection:"column",gap:12, alignItems:"center",padding:9}}>

        <View  style={{flexDirection:"row", gap:12, justifyContent:"center", alignItems:"center",borderWidth:1, borderRadius:16, paddingHorizontal:10, borderColor:"#E1E3E6", height:70  }}>
            <View style={{paddingLeft:30}}>
                    <Image
  source={require("../assets/images/Hotel.png")}
 style={styles.Hotel}  
       
/>
            </View>
            <View style={{flexDirection:"column", gap:8}} >
                <Text style={{color:"#6A7380"}}>Properties</Text>
                <View style={{flexDirection:"row", gap:12}}>
                    <Text style={{fontWeight:"700"}}>56 sale</Text>
                    <Text style={{fontWeight:"700"}}>155 rent</Text>
                </View>
            </View>
        </View>

        <View>
            <Text style={{fontWeight:"700"}}>Classic Homes</Text>
            <Text style={{color:"#6A7380"}}>Royapettah, Chennai</Text>
        </View>

        <View>
              <LocationTags2/>
        </View>

        </View>          

   
        </View>


     
      {/* Item 1 */}
    <View style={styles.V8C2}>  
        <View style={{flexDirection:"column",gap:12, alignItems:"center",padding:9}}>

        <View  style={{flexDirection:"row", gap:12, justifyContent:"center", alignItems:"center",borderWidth:1, borderRadius:16, paddingHorizontal:10, borderColor:"#E1E3E6", height:70  }}>
            <View style={{paddingLeft:30}}>
                    <Image
  source={require("../assets/images/Hotel.png")}
 style={styles.Hotel}  
       
/>
            </View>
            <View style={{flexDirection:"column", gap:8}} >
                <Text style={{color:"#6A7380"}}>Properties</Text>
                <View style={{flexDirection:"row", gap:12}}>
                    <Text style={{fontWeight:"700"}}>56 sale</Text>
                    <Text style={{fontWeight:"700"}}>155 rent</Text>
                </View>
            </View>
        </View>

        <View>
            <Text style={{fontWeight:"700"}}>Classic Homes</Text>
            <Text style={{color:"#6A7380"}}>Royapettah, Chennai</Text>
        </View>

        <View>
              <LocationTags2/>
        </View>

        </View>          

   
        </View>


     
      {/* Item 1 */}
    <View style={styles.V8C2}>  
        <View style={{flexDirection:"column",gap:12, alignItems:"center",padding:9}}>

        <View  style={{flexDirection:"row", gap:12, justifyContent:"center", alignItems:"center",borderWidth:1, borderRadius:16, paddingHorizontal:10, borderColor:"#E1E3E6", height:70  }}>
            <View style={{paddingLeft:30}}>
                    <Image
  source={require("../assets/images/Hotel.png")}
 style={styles.Hotel}  
       
/>
            </View>
            <View style={{flexDirection:"column", gap:8}} >
                <Text style={{color:"#6A7380"}}>Properties</Text>
                <View style={{flexDirection:"row", gap:12}}>
                    <Text style={{fontWeight:"700"}}>56 sale</Text>
                    <Text style={{fontWeight:"700"}}>155 rent</Text>
                </View>
            </View>
        </View>

        <View>
            <Text style={{fontWeight:"700"}}>Classic Homes</Text>
            <Text style={{color:"#6A7380"}}>Royapettah, Chennai</Text>
        </View>

        <View>
              <LocationTags2/>
        </View>

        </View>          

   
        </View>


     






         </ScrollView>

        {/*  View 2 child 3 */}
        <View style={styles.V4C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>

          {/* Parent View 9 */}
               <View style={styles.PView9}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Property Rates & Price Trends in Chennai</Text>
        </View>


        {/*  View 2 child 2 */}
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      
      
      {/* Item 1 */}
    <View style={styles.V9C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>Guduvancheri</Text>
                <Text style={styles.txtpropNum}>₹ 2,717 - 10,869 per sq.ft.</Text>
          
            </View>
        </View>



      {/* Item 2 */}
    <View style={styles.V9C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>Guduvancheri</Text>
                <Text style={styles.txtpropNum}>₹ 2,717 - 10,869 per sq.ft.</Text>
          
            </View>
        </View>



      {/* Item 3 */}
    <View style={styles.V9C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>Guduvancheri</Text>
                <Text style={styles.txtpropNum}>₹ 2,717 - 10,869 per sq.ft.</Text>
          
            </View>
        </View>



      {/* Item 4 */}
    <View style={styles.V9C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center",  }}>
                    <Text style={styles.txt664}>Guduvancheri</Text>
                <Text style={styles.txtpropNum}>₹ 2,717 - 10,869 per sq.ft.</Text>
          
            </View>
        </View>








         </ScrollView>

        {/*  View 2 child 3 */}
        <View style={styles.V4C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>

          {/* Parent View 10 */}
              <View style={styles.PView10}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Popular Landmarks in Chennai - buy Real Estate Properties</Text>
        </View>


        {/*  View 2 child 2 */}
        <PopularPlaces/>

        {/*  View 2 child 3 */}
        <View style={styles.V5C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>



          {/* Parent View 11 */}
                   <View style={styles.PView9}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Property Rates & Price Trends in Chennai</Text>
        </View>


        {/*  View 2 child 2 */}
         <View style={{flexDirection:"column", gap:20,}} >
      
      
      {/* Item 1 */}
<View style={{flexDirection:"row" , justifyContent: "space-between", paddingRight:12, gap:12,}}>
  
      {/* Child 1 */}
    <View style={styles.V11C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center", gap:12, alignItems:"center",padding:8 }}>
               
          <View style={{borderWidth:1,justifyContent: "center", alignItems:"center", borderRadius:50, height:80, width:80 }}>
            <Feather name="home" size={50} color="black" />
          </View>
          <Text style={{fontWeight:"500"}}>Ready to Move Flats</Text>
            </View>
        </View>

      {/* Child 2 */}
    <View style={styles.V11C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center", gap:12, alignItems:"center",padding:8 }}>
               
          <View style={{borderWidth:1,justifyContent: "center", alignItems:"center", borderRadius:50, height:80, width:80 }}>
            <Feather name="home" size={50} color="black" />
          </View>
          <Text style={{fontWeight:"500"}}>Ready to Move Flats</Text>
            </View>
        </View>
  
</View>
{/* End of item 1 */}


      {/* Item 2 */}
<View style={{flexDirection:"row" , justifyContent: "space-between", paddingRight:12, gap:12,}}>
  
      {/* Child 1 */}
    <View style={styles.V11C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center", gap:12, alignItems:"center",padding:8 }}>
               
          <View style={{borderWidth:1,justifyContent: "center", alignItems:"center", borderRadius:50, height:80, width:80 }}>
            <Feather name="home" size={50} color="black" />
          </View>
          <Text style={{fontWeight:"500"}}>Ready to Move Flats</Text>
            </View>
        </View>

      {/* Child 2 */}
    <View style={styles.V11C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center", gap:12, alignItems:"center",padding:8 }}>
               
          <View style={{borderWidth:1,justifyContent: "center", alignItems:"center", borderRadius:50, height:80, width:80 }}>
            <Feather name="home" size={50} color="black" />
          </View>
          <Text style={{fontWeight:"500"}}>Ready to Move Flats</Text>
            </View>
        </View>
  
</View>
{/* End of item 2 */}


      {/* Item 3 */}
<View style={{flexDirection:"row" , justifyContent: "space-between", paddingRight:12, gap:12,}}>
  
      {/* Child 1 */}
    <View style={styles.V11C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center", gap:12, alignItems:"center",padding:8 }}>
               
          <View style={{borderWidth:1,justifyContent: "center", alignItems:"center", borderRadius:50, height:80, width:80 }}>
            <Feather name="home" size={50} color="black" />
          </View>
          <Text style={{fontWeight:"500"}}>Ready to Move Flats</Text>
            </View>
        </View>

      {/* Child 2 */}
    <View style={styles.V11C2}>  
             

    <View style={{ flexDirection:"column",justifyContent: "center", gap:12, alignItems:"center",padding:8 }}>
               
          <View style={{borderWidth:1,justifyContent: "center", alignItems:"center", borderRadius:50, height:80, width:80 }}>
            <Feather name="home" size={50} color="black" />
          </View>
          <Text style={{fontWeight:"500"}}>Ready to Move Flats</Text>
            </View>
        </View>
  
</View>
{/* End of item 3 */}





         </View>

        {/*  View 2 child 3 */}
        <View style={styles.V4C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>



          {/* Parent View 12 */}
           <View style={styles.PView10}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Chennai Property Statiistics</Text>
        </View>


        {/*  View 2 child 2 */}
        <Text style={{ fontWeight: "400", fontSize: 13, lineHeight: 18, padding: 16, color: "#6A7380" }}>
  Chennai, formerly known as Madras, is the capital of Tamil Nadu. 
  It has a rich colonial history with the East India Company establishing its headquarters here. 
  The city has seen tremendous development over the past years, resulting in it being.....
  <Text style={{ color: "#FF6D17" }}> read more</Text>
</Text>



<View style={{alignItems:"center", flexDirection:"column", gap:30}}>
    <View>
        <Text style={{fontSize:32, fontWeight:"700"}}>4893 +</Text>
        <Text style={{color:"#6A7380"}}>Property Dealers</Text>
    </View>
    <View>
        <Text style={{fontSize:32, fontWeight:"700"}}>4893 +</Text>
        <Text style={{color:"#6A7380"}}>Property Dealers</Text>
    </View>
    <View>
        <Text style={{fontSize:32, fontWeight:"700"}}>4893 +</Text>
        <Text style={{color:"#6A7380"}}>Property Dealers</Text>
    </View>
    <View style={{paddingBottom:20}}>
        <Text style={{fontSize:32, fontWeight:"700"}}>4893 +</Text>
        <Text style={{color:"#6A7380"}}>Property Dealers</Text>
    </View>

</View>
        {/*  View 2 child 3 */}
        <View style={styles.V5C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>




          {/* Parent View 13 */}
                <View style={styles.PView13}>
        {/*  View 2 child 1 */}
        <View style={styles.V2C1}>
            <Text style={styles.resproptxt}>Explore Chennai Real Estate Blogs</Text>
        </View>


        {/*  View 2 child 2 */}
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      
      
      {/* Item 1 */}
        <View style={styles.V13C2}>
            <View>
               <Image
  source={require("../assets/images/Sky1.png")}
 style={styles.ScraperImage}  
       
/>

                <View style={{flexDirection:"row", gap:30, paddingVertical:10, }}>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Property Dealer</Text>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Admin</Text>
                </View>
                <View>
                    <Text style={{fontSize:16,fontWeight:"700"}}>Top 6 Residential Localities in Chennai</Text>
                   
                </View>
            </View>
        </View>

      {/* Item 1 */}
        <View style={styles.V13C2}>
            <View>
               <Image
  source={require("../assets/images/Sky2.png")}
 style={styles.ScraperImage}  
       
/>

                <View style={{flexDirection:"row", gap:30, paddingVertical:10, }}>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Property Dealer</Text>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Admin</Text>
                </View>
                <View>
                    <Text style={{fontSize:16,fontWeight:"700"}}>Top 6 Residential Localities in Chennai</Text>
                   
                </View>
            </View>
        </View>


     
      {/* Item 1 */}
        <View style={styles.V13C2}>
            <View>
               <Image
  source={require("../assets/images/Sky1.png")}
 style={styles.ScraperImage}  
       
/>

                <View style={{flexDirection:"row", gap:30, paddingVertical:10, }}>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Property Dealer</Text>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Admin</Text>
                </View>
                <View>
                    <Text style={{fontSize:16,fontWeight:"700"}}>Top 6 Residential Localities in Chennai</Text>
                   
                </View>
            </View>
        </View>

      {/* Item 1 */}
        <View style={styles.V13C2}>
            <View>
               <Image
  source={require("../assets/images/Sky2.png")}
 style={styles.ScraperImage}  
       
/>

                <View style={{flexDirection:"row", gap:30, paddingVertical:10, }}>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Property Dealer</Text>
                    <Text style={{fontSize:12, color:"#6A7380"}}>Admin</Text>
                </View>
                <View>
                    <Text style={{fontSize:16,fontWeight:"700"}}>Top 6 Residential Localities in Chennai</Text>
                   
                </View>
            </View>
        </View>


     






         </ScrollView>

        {/*  View 2 child 3 */}
        <View style={styles.V2C3}>
            <Text style={styles.showtxt}>Show More</Text>
            <View style={styles.arrowIcon}>
                 <MaterialIcons name="keyboard-arrow-down" size={20} color="#FF6D17" />
            </View>
        </View>




          </View>




          {/* Parent View 14 */}
          <View style={{paddingVertical: 12,paddingHorizontal: 16, alignItems:"center", gap:20, flexDirection:"column", marginBottom:30}}>

            {/* Item 1 */}
            <View style={{padding:5,alignItems:"center", justifyContent:"space-between", borderWidth:1, borderColor:"#E1E3E6", borderRadius:16, width:"100%", flexDirection:"row",height:50}}>
                <Text style={{fontSize:16, fontWeight:"600"}}>Property For Sale</Text>
                <MaterialIcons name="keyboard-arrow-down" size={24} color="black" />
            </View>

            <View style={{padding:5,alignItems:"center", justifyContent:"space-between", borderWidth:1, borderColor:"#E1E3E6", borderRadius:16, width:"100%", flexDirection:"row",height:50}}>
                <Text style={{fontSize:16, fontWeight:"600"}}>Flats For Rent</Text>
                <MaterialIcons name="keyboard-arrow-down" size={24} color="black" />
            </View>

            <View style={{padding:5,alignItems:"center", justifyContent:"space-between", borderWidth:1, borderColor:"#E1E3E6", borderRadius:16, width:"100%", flexDirection:"row",height:50}}>
                <Text style={{fontSize:16, fontWeight:"600"}}>Flats For Sale</Text>
                <MaterialIcons name="keyboard-arrow-down" size={24} color="black" />
            </View>

            <View style={{padding:5,alignItems:"center", justifyContent:"space-between", borderWidth:1, borderColor:"#E1E3E6", borderRadius:16, width:"100%", flexDirection:"row",height:50}}>
                <Text style={{fontSize:16, fontWeight:"600"}}>New Projects</Text>
                <MaterialIcons name="keyboard-arrow-down" size={24} color="black" />
            </View>




          </View>










        </ScrollView>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  content: {
   // paddingHorizontal: 16,
   color:"#6A738014",
  },
  PView1: {
    height: 250, 
  //  justifyContent: "center",
  //  alignItems: "center",
  //  borderRadius: 16,
    overflow: "hidden", 
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingTop: 16,
     flexDirection:"column",
    gap:16,
  },
  backgroundImage: {
    resizeMode: "cover", 
   
  },
  PropertyTxt:{
    color:"white",
    fontSize:22,
  },
 item: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#fff",
  paddingHorizontal: 16,
  paddingVertical: 10,
  borderRadius: 30,
  marginRight: 12,
},
activeItem: {
  backgroundColor: "#FF6D17",
},
iconBox: {
  width: 32,
  height: 32,
  borderRadius: 8, // rounded square
  borderWidth: 1.5,
  borderColor: "#FF6D17",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 8,
},
activeIconBox: {
  backgroundColor: "#FF6D17",
  borderColor: "#fff",
},
itemText: {
  fontSize: 16,
  fontWeight: "500",
},
CView1:{
    paddingTop:12,
    paddingBottom:30,
},
CView2:{
 //   paddingVertical:12,
},
inputBox: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#fff",
  borderRadius: 12,
  paddingHorizontal: 12,
  paddingVertical: 8,
  elevation: 3, // for shadow on Android
  shadowColor: "#000", // shadow for iOS
  shadowOpacity: 0.1,
  shadowRadius: 4,
  height:60
},
textInput: {
  flex: 1,
  fontSize: 16,
  color: "#000",
},
locationBox: {
  flexDirection: "row",
  alignItems: "center",
  marginLeft: 8,
},
locationText: {
  fontSize: 16,
  color: "#FF6D17",
  marginRight: 4,
  fontWeight: "500",
},
PView2:{
    flexDirection:"column",
    gap:20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom:50
},
ResImage:{
    height:80,
    width:110,
    borderRadius:16,
    //paddingBottom:5,
    
},
V2C2:{
  flexDirection: "column",
  padding: 10,
  height: 165,
  width: 140,
  backgroundColor: "white",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  alignItems: "center",     
},
txt6647:{
    fontSize:16,
    fontWeight:"500",
    paddingTop:20,
    paddingBottom:10,
},
V2C1:{
    paddingLeft:16,
},
resproptxt:{
     fontSize:16,
    fontWeight:"500",
},
V2C3:{
  justifyContent: "center",  
  alignItems: "center", 
  flexDirection: "row",  
  gap:10,  
  paddingTop:30,
  paddingBottom:20,
},
showtxt:{
    color: "#FF6D17",
     fontSize:15,
},
arrowIcon:{
    height: 25,
  width: 25,
 // backgroundColor: "white",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 50,     // makes it circular
  borderWidth: 2,       // border thickness
  borderColor: "#FF6D17", // border color
},
PView3:{
    flexDirection:"column",
    gap:20,
    backgroundColor:"white",
    paddingVertical:20
},
FarmLand:{
    height:80,
    width:80,
    borderRadius:16,
    //paddingBottom:5,
    
},
V3C2:{
  flexDirection: "column",
  padding: 10,
  height: 105,
  width: 200,
  backgroundColor: "#D9EFE9",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  alignItems: "center",     
},
V3C21:{
  flexDirection: "column",
  padding: 10,
  height: 105,
  width: 200,
  backgroundColor: "#F7EEDD",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  alignItems: "center",     
},
txt664:{
    fontSize:16,
    fontWeight:"500",
    paddingTop:20,
    paddingBottom:10,
},
V3C1:{
    paddingLeft:16,
},
resproptxxt:{
     fontSize:16,
    fontWeight:"500",
},
txtexplore:{
    color:"#FF6D17",
},
PView4:{
    flexDirection:"column",
    gap:20,
    paddingBottom:50,
    paddingTop:50,
},
V4C2:{
  flexDirection: "column",
  paddingBottom: 20,
  paddingHorizontal: 20,
  height: 70,
  width: 150,
  backgroundColor: "#ffffffff",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  //alignItems: "center",
},
txtpropNum:{
    color:"#6A7380",
},
V4C3:{
  justifyContent: "center",  
  alignItems: "center", 
  flexDirection: "row",  
  gap:10,  
  paddingTop:10,
 // paddingBottom:10,
},
V5C3:{
  justifyContent: "center",  
  alignItems: "center", 
  flexDirection: "row",  
  gap:10,  
  paddingTop:0,
  paddingBottom:20,
},
V6C2:{
  flexDirection: "column",
  paddingVertical:12,
 
  paddingBottom: 20,
 // paddingHorizontal: 16,
  height: 170,
  width: "100%",
 // backgroundColor: "#ffffffff",
  borderRadius: 16,
 // marginLeft: 12,    
//  marginRight: 12,    
  borderBottomWidth:1,
  borderColor:"#b2b5baff"
  //justifyContent: "center",  
  //alignItems: "center",
},
PortImage:{
    height:140,
    width:140,
    borderRadius:16,
    //paddingBottom:5,
    
},
PView6:{
    flexDirection:"column",
    gap:20,
    paddingBottom:50,
    paddingTop:50,
 //   backgroundColor:"rgba(106, 115, 128, 0.08)"
},
PView7:{
    flexDirection:"column",
    gap:20,
    backgroundColor:"white",
    paddingVertical:20
},
V7C2:{
  flexDirection: "column",
  padding: 16,
  height: 140,
  width: 240,
  backgroundColor: "#D9EFE9",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  //alignItems: "center",     
},
V7C1:{
    paddingLeft:16,
},

V8C2:{
  flexDirection: "column",
  paddingBottom: 20,
  paddingHorizontal: 20,
  height: 200,
  width: 230,
  backgroundColor: "#ffffffff",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  //alignItems: "center",
},
Hotel:{
    height:50,
    width:50,
    borderRadius:50,
    //paddingBottom:5,
    
},
PView9:{
    flexDirection:"column",
    gap:20,
    paddingBottom:50,
    paddingTop:50,
    backgroundColor: "#ffffffff",
},
V9C2:{
  flexDirection: "column",
  paddingBottom: 20,
  paddingHorizontal: 20,
  height: 80,
  width: 220,
  backgroundColor: "#F3F4F5",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  //alignItems: "center",
},
PView10:{
    flexDirection:"column",
    gap:20,
   // backgroundColor:"white",
    paddingVertical:20
},
V11C2:{
  flexDirection: "column",
  paddingBottom: 20,
  paddingHorizontal: 20,
  height: 160,
  width: 160,
  backgroundColor: "#F3F4F5",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  //alignItems: "center",
},
PView13:{
    flexDirection:"column",
    gap:20,
    paddingBottom:50,
    paddingTop:20,
     backgroundColor: "#ffffffff",
},
ScraperImage:{
    height:100,
    width:165,
    borderRadius:16,
    //paddingBottom:5,
    
},
V13C2:{
  flexDirection: "column",
  padding: 10,
  height: 190,
  width: 190,
  backgroundColor: "#F3F4F5",
  borderRadius: 16,
  marginLeft: 12,          
  //justifyContent: "center",  
  alignItems: "center",     
},

});
