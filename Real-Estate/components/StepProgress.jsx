import React from "react";
import { View, Text, StyleSheet } from "react-native";

const steps = [
  "Create Account",
  "Verify Mobile",
  "Property Details",
  "More Details",
];

const StepProgress = ({ currentStep }) => {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const parts = step.split(" "); // split into words

        return (
          <View style={styles.stepContainer} key={index}>
            {/* Circle + labels in one block */}
            <View style={styles.centerBlock}>
              <View
                style={[
                  styles.circle,
                  { backgroundColor: isActive ? "orange" : "#ccc" },
                ]}
              >
                <Text style={styles.circleText}>{stepNum}</Text>
              </View>

              {parts.map((word, i) => (
                <Text
                  key={i}
                  style={[
                    styles.label,
                    { fontWeight: isActive ? "bold" : "normal" },
                  ]}
                >
                  {word}
                </Text>
              ))}
            </View>

            {/* Connecting lines */}
            {index !== steps.length - 1 && (
              <View
                style={[
                  styles.line,
                  { backgroundColor: index + 1 <= currentStep ? "orange" : "#ccc" },
                ]}
              />
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 10,
  },
  stepContainer: {
    flex: 1,
    alignItems: "center",
    position: "relative",
  },
  centerBlock: {
    alignItems: "center",
  },
  circle: {
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  circleText: {
    color: "white",
    fontWeight: "bold",
  },
  label: {
    fontSize: 12,
    marginTop: 3,
    textAlign: "center",
  },
  line: {
    position: "absolute",
    top: 15, // aligns with circle center
    right: -50, // pushes line outward (adjust based on width)
    width: "100%",
    height: 2,
  },
});

export default StepProgress;
