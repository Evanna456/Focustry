import { defineStore } from 'pinia';
import dayjs from 'dayjs';
import axios from 'axios';

export const useUserStore = defineStore('user', {
  state: () => ({
    role_id: sessionStorage.getItem('role_id'),
    session_id: sessionStorage.getItem('session_id'),
    session_token: sessionStorage.getItem('session_token'),
    session_expiry: sessionStorage.getItem('session_expiry'),
    firstname: sessionStorage.getItem('firstname'),
    lastname: sessionStorage.getItem('lastname'),
  }),

  getters: {},

  actions: {
    reset(){
      this.role_id = '';
      this.session_id =  '';
      this.session_token = '';
      this.firstname = '';
      this.lastname = '';
    },
    sessionRefresh(){
       const date1 = dayjs().format('YYYY-MM-DD HH:mm:ss');
       const date2 =  dayjs(this.session_expiry);
       const timeDifference = date2.diff(date1);
       if (timeDifference <= 300000) {
        axios.get(
        process.env.url + '/authenticated/v1/refresh/session',
        {
        headers: {
         'Content-Type': 'application/json',
         session_id: this.session_id,
         session_token: this.session_token,
        }
        })
        .then(function (response) {
          useUserStore().session_expiry = response.data.session_expiry;
          sessionStorage.setItem('session_expiry', response.data.session_expiry);
         })
        .catch(function (error) {
          let errorMessage = error.response.data.message;
          if (errorMessage == undefined) {
           errorMessage = 'Server Error';
          }
          alert(errorMessage);
        });
      }
    },
    updateSession(newSession: string){
       this.session_expiry = newSession;
    }
  }
});
