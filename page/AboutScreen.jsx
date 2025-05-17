import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { moderateScale, verticalScale } from 'react-native-size-matters';

import LucasLogo from "../assets/lucas-logo.png"

const AboutScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        {/* Icône/Emoji */}
        <Image source={LucasLogo} style={styles.icon} resizeMode="contain"/>

        {/* Titre */}
        <Text style={styles.title}>Lucas Mobile Portail</Text>

        {/* Version */}
        <Text style={styles.version}>Version 1.0.1</Text>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>
            Cette application est un projet personnel réalisé à titre d’essai.
            Elle n’est pas liée ou reconnue officiellement par l’établissement.
            Certaines fonctionnalités peuvent encore évoluer.
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2025 – KOUKO Faouzane. Tous droits réservés.
        </Text>
      </View>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: moderateScale(24),
    paddingBottom: verticalScale(40),
    backgroundColor: "#f5f5f5",
  },
  content: {
    alignItems: "center",
    marginTop: verticalScale(40),
    marginBottom: verticalScale(40),
  },
  icon: {
    height: moderateScale(150),
    marginBottom: verticalScale(24),
    // color: "#4a6da7",
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "600",
    marginBottom: verticalScale(8),
    color: "#2c3e50",
    textAlign: "center",
  },
  version: {
    fontSize: moderateScale(16),
    color: "#7f8c8d",
    marginBottom: verticalScale(24),
  },
  descriptionContainer: {
    backgroundColor: "#ffffff",
    borderRadius: moderateScale(12),
    padding: moderateScale(20),
    width: "100%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: verticalScale(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    elevation: 3,
  },
  description: {
    fontSize: moderateScale(15),
    lineHeight: moderateScale(24),
    color: "#34495e",
    textAlign: "center",
  },
  footer: {
    marginTop: "auto",
    paddingTop: verticalScale(20),
  },
  footerText: {
    fontSize: moderateScale(12),
    color: "#95a5a6",
    textAlign: "center",
  },
});

export default AboutScreen;
