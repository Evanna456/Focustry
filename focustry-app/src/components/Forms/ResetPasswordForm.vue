<template>
  <div class="row">
    <div class="col-12 flex justify-center items-center">
      <div class="card bg-base-100 max-w-[500px] w-full shadow-xl mt-[10%]">
        <div class="card-body">
          <h2 class="card-title justify-center" align="center">Reset Password</h2>
          <Alert
            :warningAlertShow="warningAlertShow"
            :warningAlertText="warningAlertText"
            :successAlertShow="successAlertShow"
            :successAlertText="successAlertText"
          />
          <Form
            ref="resetTokenForm"
            @submit="resetPasswordSubmit()"
            v-bind:validation-schema="schema"
            v-slot="{ errors }"
          >
            <span id="error">{{ errors.confirmPassword }}</span>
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
            <span id="error" v-show="showConfirmPasswordError">Password is not the same</span>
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
                name="confirmPassword"
                class="grow"
                v-model="data.confirmPassword"
                v-bind="confirmPasswordAttrs"
                type="password"
                placeholder="Confirm Password"
              />
            </label>
            <button class="btn btn-primary w-full pt-1" :disabled="resetPassBtnDisabled">
              Reset My Password
            </button>
          </Form>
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
import Alert from '../Alert.vue';
import { useRouter } from 'vue-router';
const router = useRouter();

defineOptions({
  name: 'ResetPasswordForm',
});

const props = defineProps({
  userId: Number,
  remToken: String,
});

let resetTokenForm = ref();
let resetPassBtnDisabled = ref();
let showConfirmPasswordError = ref();
let warningAlertShow = ref(false);
let warningAlertText = ref();
let successAlertShow = ref(false);
let successAlertText = ref();
let generateBtnDisabled = ref(false);

const { values, errors, defineField, meta } = useForm();
ref({ errors, meta, values });
const [password, passwordAttrs] = defineField('password');
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword');
let data = reactive({
  password: password,
  confirmPassword: confirmPassword,
});
const schema = object({
  password: string()
    .required()
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
      'Minimum eight characters, at least one uppercase letter, one lowercase letter and one number',
    ),
  confirmPassword: string().optional(),
});

function resetPasswordSubmit() {
  if (meta.value.valid == true) {
    if (data.password == data.confirmPassword) {
      console.log('asdasdas');
      resetPassBtnDisabled.value = true;
      axios
        .post(
          process.env.url + '/auth/v1/reset-password',
          {
            user_id: props.userId,
            password: data.password,
            rem_token: props.remToken,
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          },
        )
        .then(function (response) {
          router.push('/');
        })
        .catch(function (error) {
          let errorMessage = error.response.data.message;
          if (errorMessage == undefined) {
            errorMessage = 'Server Error';
          }
          data.password = '';
          data.confirmPassword = '';
          generateBtnDisabled.value = false;
          warningAlertShow.value = true;
          warningAlertText.value = errorMessage;
        });
    } else {
      showConfirmPasswordError.value = true;
      warningAlertText.value = 'Password is not the Same';
    }
  }
}
</script>
