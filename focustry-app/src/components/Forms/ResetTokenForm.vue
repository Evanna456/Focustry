<template>
  <dialog id="resetTokenModal" class="modal" :open="resetTokenModalOpen">
    <div class="modal-box">
      <div class="col-12 flex justify-center items-center">
        <div class="card-body">
          <h2 class="card-title justify-center" align="center">SignIn</h2>
          <Alert
            :warningAlertShow="warningAlertShow"
            :warningAlertText="warningAlertText"
            :successAlertShow="successAlertShow"
            :successAlertText="successAlertText"
          />
          <Form
            ref="generateResetTokenForm"
            @submit="generateTokenSubmit"
            :validation-schema="schema"
            v-slot="{ errors }"
          >
            <span id="error">{{ errors.resetToken }}</span>
            <label class="input input-bordered flex items-center gap-2 mt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 6h.008v.008H6V6Z"
                />
              </svg>
              <Field
                name="resetToken"
                class="grow"
                v-model="data.resetToken"
                v-bind="resetTokenAttrs"
                type="text"
                placeholder="Token"
                readonly
              />
            </label>
            <button
              class="btn btn-primary w-full pt-1"
              :disabled="generateBtnDisabled"
            >
              Generate
            </button>
          </Form>
          <button
            class="btn btn-warning w-full pt-1"
            @click="hideResetTokenModal()"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { Form, Field, useForm } from 'vee-validate';
import { object, string } from 'yup';
import axios from 'axios';
import { useUserStore } from '../../stores/user';
import Alert from '../Alert.vue';
const userStore = useUserStore();

defineOptions({
  name: 'ResetTokenForm',
});

let props = defineProps({
  resetTokenModalOpen: null,
  userId: Number,
});

const emit = defineEmits(['hideResetTokenModal']);

function hideResetTokenModal() {
  emit('hideResetTokenModal');
}

let generateResetTokenForm = ref();
let warningAlertShow = ref(false);
let warningAlertText = ref();
let successAlertShow = ref(false);
let successAlertText = ref();
let generateBtnDisabled = ref(false);

const { values, errors, defineField, meta } = useForm();
ref({ errors, meta, values });
const [resetToken, resetTokenAttrs] = defineField('resetToken');
let data = reactive({
  resetToken: resetToken,
});
const schema = object({
  resetToken: string().optional(),
});

function generateTokenSubmit() {
  if (meta.value.valid == true) {
    generateBtnDisabled.value = true;
    axios
      .post(
        process.env.url + '/admin/v1/generate-reset-token',
        {
          user_id: props.userId,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            session_id: userStore.session_id,
            session_token: userStore.session_token,
          },
        },
      )
      .then(function (response) {
        generateBtnDisabled.value = false;
        data.resetToken =
          process.env.app +
          '/reset-password/' +
          props.userId +
          '/' +
          response.data;
        userStore.sessionRefresh();
      })
      .catch(function (error) {
        let errorMessage = process.env.url + '/' + error.response.data.message;
        if (errorMessage == undefined) {
          errorMessage = 'Server Error';
        }
        data.resetToken.value = '';
        generateBtnDisabled.value = false;
        warningAlertShow.value = true;
        warningAlertText.value = errorMessage;
      });
  }
}
</script>
