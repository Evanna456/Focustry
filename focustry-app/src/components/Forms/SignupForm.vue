<template>
  <div class="row">
    <div class="col-12 flex justify-center items-center">
      <div class="card bg-base-100 max-w-[500px] w-full shadow-xl mt-[10%]">
        <div class="card-body">
          <h2 class="card-title justify-center" align="center">SignUp</h2>
          <Alert
            :warningAlertShow="signUpWarningAlertShow"
            :warningAlertText="signUpWarningAlertText"
            :successAlertShow="signUpSuccessAlertShow"
            :successAlertText="signUpSuccessAlertText"
          />
          <Form
            ref="signupForm"
            @submit="onSubmit"
            v-bind:validation-schema="schema"
            v-slot="{ errors }"
          >
            <span id="error">{{ errors.firstname }}</span>
            <label class="input input-bordered flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                class="h-4 w-4 opacity-70"
              >
                <path
                  d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z"
                />
              </svg>
              <Field
                name="firstname"
                class="grow"
                v-model="data.firstname"
                v-bind="firstnameAttrs"
                type="text"
                placeholder="FirstName"
              />
            </label>
            <span id="error">{{ errors.lastname }}</span>
            <label class="input input-bordered flex items-center gap-2 mt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                class="h-4 w-4 opacity-70"
              >
                <path
                  d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z"
                />
              </svg>
              <Field
                name="lastname"
                class="grow"
                v-model="data.lastname"
                v-bind="lastnameAttrs"
                type="text"
                placeholder="LastName"
              />
            </label>
            <span id="error">{{ errors.email }}</span>
            <label class="input input-bordered flex items-center gap-2 mt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                class="h-4 w-4 opacity-70"
              >
                <path
                  d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z"
                />
                <path
                  d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z"
                />
              </svg>
              <Field
                name="email"
                class="grow"
                v-model="data.email"
                v-bind="emailAttrs"
                type="text"
                placeholder="Email"
              />
            </label>
            <span id="error">{{ errors.username }}</span>
            <label class="input input-bordered flex items-center gap-2 mt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                class="h-4 w-4 opacity-70"
              >
                <path
                  d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z"
                />
              </svg>
              <Field
                name="username"
                class="grow"
                v-model="data.username"
                v-bind="usernameAttrs"
                type="text"
                placeholder="Username"
              />
            </label>
            <span id="error">{{ errors.password }}</span>
            <label class="input input-bordered flex items-center gap-2 mt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                class="h-4 w-4 opacity-70"
              >
                <path
                  fill-rule="evenodd"
                  d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                  clip-rule="evenodd"
                />
              </svg>
              <Field
                name="password"
                class="grow"
                v-model="data.password"
                v-bind="passwordAttrs"
                type="password"
                placeholder="Password"
              />
            </label>
            <span id="error" v-show="showConfirmPasswordError"
              >Password is not the same</span
            >
            <label class="input input-bordered flex items-center gap-2 mt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                class="h-4 w-4 opacity-70"
              >
                <path
                  fill-rule="evenodd"
                  d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                  clip-rule="evenodd"
                />
              </svg>
              <input
                name="confirmPassword"
                class="grow"
                v-model="data.confirmPassword"
                type="password"
                placeholder="Confirm Password"
              />
            </label>
            <button
              class="btn btn-primary w-full pt-1"
              :disabled="signUpBtnDisabled"
            >
              Sign-Up
            </button>
            <small
              class="flex justify-center"
              id="link"
              v-on:click="$router.push('/')"
              >Back to SignIn</small
            >
          </Form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { Form, Field, useForm } from 'vee-validate';
import { ref as yupRef, object, string } from 'yup';
import axios from 'axios';
import { Users } from '../../models/users';
import Alert from '../Alert.vue';

defineOptions({
  name: 'SignupPage',
});

let signupForm = ref();
let signUpWarningAlertShow = ref(false);
let signUpWarningAlertText = ref();
let signUpSuccessAlertShow = ref(false);
let signUpSuccessAlertText = ref();
let signUpBtnDisabled = ref(false);
let showConfirmPasswordError = ref(false);
const { values, errors, defineField, meta } = useForm<Users>();
ref({ errors, meta, values });
const [firstname, firstnameAttrs] = defineField('firstname');
const [lastname, lastnameAttrs] = defineField('lastname');
const [email, emailAttrs] = defineField('email');
const [username, usernameAttrs] = defineField('username');
const [password, passwordAttrs] = defineField('password');
let data = reactive({
  firstname: firstname,
  lastname: lastname,
  email: email,
  username: username,
  password: password,
  confirmPassword: '',
});
const schema = object({
  firstname: string().required(),
  lastname: string().required(),
  email: string().required().email(),
  username: string()
    .required()
    .matches(
      /^[a-zA-Z0-9]+$/,
      'Username should only contain letters and numbers',
    ),
  password: string()
    .required()
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
      'One lowercase character',
    ),
});

function onSubmit() {
  if (data.password != data.confirmPassword) {
    showConfirmPasswordError.value = true;
    return;
  } else if (data.password == data.confirmPassword) {
    showConfirmPasswordError.value = false;
  }
  if (meta.value.valid == true) {
    signUpBtnDisabled.value = true;
    axios
      .post(
        process.env.url + '/auth/v1/signup',
        {
          firstname: data.firstname,
          lastname: data.lastname,
          email: data.email,
          username: data.username,
          password: data.password,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      )
      .then(function (response) {
        signupForm.value.resetForm();
        data.confirmPassword = '';
        signUpBtnDisabled.value = false;
        signUpSuccessAlertShow.value = true;
        signUpSuccessAlertText.value = response.data.message;
        console.log(response);
      })
      .catch(function (error) {
        let errorMessage = error.response.data.message;
        if (errorMessage != undefined || errorMessage != null) {
          errorMessage = error.response.data.message;
        } else {
          errorMessage = 'Server Error';
        }
        signUpBtnDisabled.value = false;
        signUpWarningAlertShow.value = true;
        signUpWarningAlertText.value = errorMessage;
        console.log(error);
      });
  }
}
</script>
