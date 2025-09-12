<template>
  <div class="row">
    <div class="col-12 flex justify-center items-center">
      <div class="card bg-base-100 max-w-[500px] w-full shadow-xl mt-[10%]">
        <div class="card-body">
          <h2 class="card-title justify-center" align="center">SignIn</h2>
          <Alert
            :warningAlertShow="signInWarningAlertShow"
            :warningAlertText="signInWarningAlertText"
            :successAlertShow="signInSuccessAlertShow"
            :successAlertText="signInSuccessAlertText"
          />
          <Form
            ref="signInForm"
            @submit="signInSubmit"
            :validation-schema="schema"
            v-slot="{ errors }"
          >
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
            <button
              class="btn btn-primary w-full pt-1"
              :disabled="signInBtnDisabled"
            >
              Sign-In
            </button>
          </Form>
          <small
            class="flex justify-center"
            id="link"
            v-on:click="$router.push('/signup')"
            >Register?
          </small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { Form, Field, useForm } from 'vee-validate';
import { object, string } from 'yup';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { useUserStore } from '../../stores/user';
const router = useRouter();
import Alert from '../Alert.vue';
const userStore = useUserStore();

defineOptions({
  name: 'SignInForm',
});

let signInForm = ref();
let signInWarningAlertShow = ref(false);
let signInWarningAlertText = ref();
let signInSuccessAlertShow = ref(false);
let signInSuccessAlertText = ref();
let signInBtnDisabled = ref(false);
const { values, errors, defineField, meta } = useForm();
ref({ errors, meta, values });
const [username, usernameAttrs] = defineField('username');
const [password, passwordAttrs] = defineField('password');
let data = reactive({
  username: username,
  password: password,
});
const schema = object({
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
      'Minimum eight characters, at least one uppercase letter, one lowercase letter and one number',
    ),
});

function signInSubmit() {
  if (meta.value.valid == true) {
    signInBtnDisabled.value = true;
    axios
      .post(
        process.env.url + '/auth/v1/signin',
        {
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
        userStore.role_id = response.data.role_id;
        userStore.session_id = response.data.username;
        userStore.session_token = response.data.session_token;
        userStore.session_expiry = response.data.session_expiry;
        userStore.firstname = response.data.firstname;
        userStore.lastname = response.data.lastname;
        sessionStorage.setItem('role_id', response.data.role_id);
        sessionStorage.setItem('session_id', response.data.username);
        sessionStorage.setItem('session_token', response.data.session_token);
        sessionStorage.setItem('session_expiry', response.data.session_expiry);
        sessionStorage.setItem('firstname', response.data.firstname);
        sessionStorage.setItem('lastname', response.data.lastname);
        if (response.data.role_id == '0') {
          router.push('/admin/users');
        } else if (response.data.role_id == '3') {
          router.push('/mfa');
        } else {
          //..nothing
        }
      })
      .catch(function (error) {
        let errorMessage = error.response.data.message;
        if (errorMessage == undefined) {
          errorMessage = 'Server Error';
        }
        data.password = '';
        signInBtnDisabled.value = false;
        signInWarningAlertShow.value = true;
        signInWarningAlertText.value = errorMessage;
      });
  }
}
</script>
