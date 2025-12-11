import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Switch,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [subscribe, setSubscribe] = useState(false);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});

  
  const emailRef = useRef();
  const passwordRef = useRef();
  const commentRef = useRef();

 
  const validate = () => {
    const newErrors = {};


    if (!name.trim()) {
      newErrors.name = "Имя не может быть пустым";
    } else if (name.trim().length < 2) {
      newErrors.name = "Имя должно быть минимум 2 символа";
    }


    if (!email.trim()) {
      newErrors.email = "Email не может быть пустым";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Введите корректный email";
    }


    if (!password) {
      newErrors.password = "Пароль не может быть пустым";
    } else if (password.length < 6) {
      newErrors.password = "Пароль должен быть минимум 6 символов";
    }


    if (comment.length > 200) {
      newErrors.comment = "Комментарий не может быть длиннее 200 символов";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  useEffect(() => {
    validate();
  }, [name, email, password, comment]);


  const handleRegister = () => {
    if (validate()) {
      Alert.alert(
        "Регистрация успешна",
        `Имя: ${name}\nEmail: ${email}\nПароль: ${password}\nПодписка: ${
          subscribe ? "Да" : "Нет"
        }\nКомментарий: ${comment}`
      );


      setName("");
      setEmail("");
      setPassword("");
      setSubscribe(false);
      setComment("");
    } else {
      Alert.alert("Ошибка", "Проверьте правильность заполнения полей");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Форма регистрации</Text>

        {/* Поле ИМЯ */}
        <Text style={styles.label}>Имя</Text>
        <TextInput
          style={styles.input}
          placeholder="Имя"
          value={name}
          onChangeText={setName}
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current.focus()}
          blurOnSubmit={false}
        />
        {errors.name && <Text style={styles.error}>{errors.name}</Text>}

        {/* Поле EMAIL */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          ref={emailRef}
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current.focus()}
          blurOnSubmit={false}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        {/* Поле ПАРОЛЬ */}
        <Text style={styles.label}>Пароль</Text>
        <TextInput
          ref={passwordRef}
          style={styles.input}
          placeholder="Пароль"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          returnKeyType="next"
          onSubmitEditing={() => commentRef.current.focus()}
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        {/* Переключатель ПОДПИСКА */}
        <View style={styles.switchContainer}>
          <Text style={styles.label}>Подписка на новости:</Text>
          <Switch
            value={subscribe}
            onValueChange={setSubscribe}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={subscribe ? "#0a84ff" : "#f4f3f4"}
          />
        </View>

        {/* Поле КОММЕНТАРИЙ */}
        <Text style={styles.label}>Комментарий</Text>
        <TextInput
          ref={commentRef}
          style={[styles.input, styles.textArea]}
          placeholder="Комментарий"
          value={comment}
          onChangeText={setComment}
          multiline={true}
          numberOfLines={4}
          maxLength={200}
          textAlignVertical="top"
        />
        <Text style={styles.charCount}>{comment.length}/200</Text>
        {errors.comment && <Text style={styles.error}>{errors.comment}</Text>}

        {/* Кнопка РЕГИСТРАЦИЯ */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>Зарегистрироваться</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    alignItems: "stretch",
    backgroundColor: "#f9f9f9",
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: "#333",
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginBottom: 4,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  textArea: {
    height: 100,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  charCount: {
    textAlign: "right",
    marginBottom: 8,
    color: "#666",
    fontSize: 12,
  },
  button: {
    padding: 14,
    backgroundColor: "#0a84ff",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 40,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  error: {
    color: "red",
    marginBottom: 12,
    fontSize: 12,
  },
});