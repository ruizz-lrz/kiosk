import React, { useState, useContext, createContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from "react-native";

export const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [role, setRole] = useState(null);

  return (
    <AppContext.Provider value={{ cart, setCart, role, setRole }}>
      {children}
    </AppContext.Provider>
  );
};


import Navbar from "./components/Navbar.js";

function Login({ navigation }) {
  const { setRole } = useContext(AppContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginAs = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === "buyer") navigation.replace("Home");
    if (selectedRole === "farmer") navigation.replace("FarmerDashboard");
  };

  return (
    <View style={styles.center}>
      <Text style={styles.title}>FarmTech Login</Text>
      <TextInput
        placeholder="Email or Phone"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <TouchableOpacity style={styles.btn} onPress={() => loginAs("buyer")}>
        <Text style={styles.btnText}>Login as Buyer</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => loginAs("farmer")}>
        <Text style={styles.btnText}>Login as Farmer</Text>
      </TouchableOpacity>
    </View>
  );
}

function Home({ navigation }) {
  return (
    <View style={{ flex: 1 }}>
      <Navbar title="FarmTech" role="user" />
      <View style={styles.center}>
        <Text style={styles.title}>🏠 Buyer Home</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Cart")}>
          <Text style={styles.btnText}>Go to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Orders")}>
          <Text style={styles.btnText}>My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Chat")}>
          <Text style={styles.btnText}>Chat with Farmers</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function FarmerDashboard({ navigation }) {
  return (
    <View style={{ flex: 1 }}>
      <Navbar title="Farmer Dashboard" role="farmer" />
      <View style={styles.center}>
        <Text style={styles.title}>👨‍🌾 Farmer Dashboard</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("PostCrop")}>
          <Text style={styles.btnText}>➕ Post Crop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("FarmerProfile")}>
          <Text style={styles.btnText}>👤 View Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Orders")}>
          <Text style={styles.btnText}>📦 View Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Chat")}>
          <Text style={styles.btnText}>💬 Chat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function PostCrop({ navigation }) {
  return (
    <View style={{ flex: 1 }}>
      <Navbar title="Post Crop" role="farmer" showBack />
      <View style={styles.center}>
        <Text>📷 Farmer can post crop here</Text>
      </View>
    </View>
  );
}

function FarmerProfile() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar title="My Profile" role="farmer" showBack />
      <View style={styles.center}>
        <Text>👤 Farmer Profile Page</Text>
      </View>
    </View>
  );
}

function Orders() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar title="Orders" />
      <View style={styles.center}>
        <Text>📦 Orders Page</Text>
      </View>
    </View>
  );
}

function Cart() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar title="Cart" role="user" showBack />
      <View style={styles.center}>
        <Text>🛒 Cart Page</Text>
      </View>
    </View>
  );
}

function Chat() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar title="Chat" />
      <View style={styles.center}>
        <Text>💬 Chat Page</Text>
      </View>
    </View>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Cart" component={Cart} />
          <Stack.Screen name="Orders" component={Orders} />
          <Stack.Screen name="FarmerDashboard" component={FarmerDashboard} />
          <Stack.Screen name="PostCrop" component={PostCrop} />
          <Stack.Screen name="FarmerProfile" component={FarmerProfile} />
          <Stack.Screen name="Chat" component={Chat} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "80%",
    padding: 10,
    marginVertical: 8,
    borderRadius: 6,
  },
  btn: {
    backgroundColor: "#2e7d32",
    padding: 12,
    borderRadius: 6,
    marginVertical: 8,
    width: 200,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});

