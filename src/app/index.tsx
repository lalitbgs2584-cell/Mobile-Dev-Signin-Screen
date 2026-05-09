import Icon from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const App = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={40}
        contentContainerStyle={styles.contentContainerStyle}
        style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/logo.png')}
              style={{
                width: 150,
                height: 150,
              }}
            />
            <Text style={styles.title}>
              Sign In
            </Text>
            <Text style={styles.subtitle}>Let's experience the joy of telecare AI.</Text>
          </View>

          <View style={{ marginTop: 30 }}>
            <Text style={{ fontWeight: "bold" }}>Email Address</Text>
            <View style={styles.inputContainer}>
              <Icon
                name='mail-outline'
                size={20}
                color="black"
              />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email address"
                style={styles.inputBox}
              />
            </View>
            <View style={{ marginTop: 10 }}>
              <Text style={{ fontWeight: "bold" }}>Password</Text>
              <View style={styles.passwordContainer}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  flex:1
                }}>
                  <Icon
                    name='lock-closed-outline'
                    size={20}
                    color="black"
                  />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    style={styles.inputBox}
                    secureTextEntry
                  />
                </View>
                <Icon
                  name='eye-off'
                  size={20}
                  color="black"
                />
              </View>
            </View>
            <TouchableOpacity style={{ flexDirection: 'row', backgroundColor: '#16d916ff', height: 50, justifyContent: 'center', alignItems: 'center', borderRadius: 50, marginTop: 20 }} onPress={() => alert("Logged in Successfully")}>
              <Text style={{ fontSize: 18, color: "white", fontWeight: 600 }} >
                Sign In
              </Text>

              <Icon
                name="arrow-forward"
                size={20}
                style={{ marginLeft: 10 }}
                color="white"
              />
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 20, flexDirection: "row", justifyContent: "center" }}>
            <Icon
              name='logo-facebook'
              size={40}
              color="black"
            />
            <Icon
              name='logo-google'
              size={40}
              color="black"
              style={{ marginLeft: 20 }} />
            <Icon
              name='logo-instagram'
              size={40}
              color="black"
              style={{ marginLeft: 20 }} />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 40, }}>
            <Text>
              Don't have an account?
              <Text style={{ color: 'green', fontWeight: 'bold' }}>Sign up</Text>
            </Text>
          </View>
          <View style={{ marginTop: 4, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', }}>
            <Text style={{ color: 'green', fontWeight: 'bold' }}>Fogot your password</Text>
          </View>
        </ScrollView>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20
  },
  contentContainerStyle: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  logoContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#40e424ff',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginTop: 10,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#17ba30ff',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginTop: 10,
  },
  title: {
    fontSize: 35,
    fontWeight: "bold"
  },
  subtitle: {
    fontSize: 15,
    marginTop: 10,
    color: "gray",

  },
  inputBox: {
    height: 50,
    padding: 10,
    cursor: 'pointer'
  },
  button: {

  }
});
export default App;