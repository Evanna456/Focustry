<template>
  <dialog id="my_modal_1" class="modal" :open="props.deleteItemModalOpen">
    <div class="modal-box">
      <h3 class="text-lg font-bold text-center">Warning</h3>
      <p class="py-4">{{ props.deleteItemModalMessage }}</p>
      <button class="btn btn-error w-full pt-1" @click="deleteItem()">
        Delete
      </button>
      <button class="btn btn-warning w-full pt-1" @click="hideDeleteModal()">
        Close
      </button>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import axios from 'axios';
import { useUserStore } from '../stores/user';
const userStore = useUserStore();

defineOptions({
  name: 'DeleteItemModal',
});

const emit = defineEmits(['hideItemDeleteModal', 'confirmedDelete']);

let props = defineProps({
  deleteItemModalOpen: null,
  deleteItemModalMessage: String,
  id: Number,
  url: String,
});

function hideDeleteModal() {
  emit('hideItemDeleteModal');
}

function deleteItem() {
  axios
    .post(
      process.env.url + props.url!,
      {
        id: props.id,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          session_id: userStore.session_id,
          session_token: userStore.session_token,
        },
      },
    )
    .then(function () {
      emit('hideItemDeleteModal');
      emit('confirmedDelete');
    })
    .catch(function (error) {
      console.log(error);
    });
}
</script>
