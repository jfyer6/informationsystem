import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const STORAGE_KEY = 'personal-info-system'

const defaultState = {
  activeModule: 0,
  personalInfo: {
    id: '',
    name: '',
    gender: '',
    birthday: '',
    email: '',
    phone: '',
    address: '',
    avatar: '',
    summary: ''
  },
  educationList: [],
  workExperienceList: [],
  skillCertificateList: [],
  settings: {
    id: 'settings',
    sysTheme: 'light',
    language: 'zh-CN',
    notifications: true
  }
}

const loadFromStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      return JSON.parse(data)
    }
  } catch (e) {
    console.error('Failed to load data from storage:', e)
  }
  return null
}

const saveToStorage = (state) => {
  try {
    const data = {
      personalInfo: state.personalInfo,
      educationList: state.educationList,
      workExperienceList: state.workExperienceList,
      skillCertificateList: state.skillCertificateList,
      settings: state.settings
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.error('Failed to save data to storage:', e)
  }
}

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export default new Vuex.Store({
  state: loadFromStorage() || { ...defaultState },

  mutations: {
    SET_ACTIVE_MODULE(state, index) {
      state.activeModule = index
    },

    SET_PERSONAL_INFO(state, data) {
      state.personalInfo = {
        ...state.personalInfo,
        ...data,
        id: state.personalInfo.id || generateId()
      }
      saveToStorage(state)
    },

    SET_EDUCATION_LIST(state, list) {
      state.educationList = list
      saveToStorage(state)
    },

    ADD_EDUCATION(state, item) {
      const newItem = {
        ...item,
        id: generateId()
      }
      state.educationList.push(newItem)
      saveToStorage(state)
    },

    UPDATE_EDUCATION(state, item) {
      const index = state.educationList.findIndex(e => e.id === item.id)
      if (index !== -1) {
        state.educationList.splice(index, 1, item)
        saveToStorage(state)
      }
    },

    DELETE_EDUCATION(state, id) {
      const index = state.educationList.findIndex(e => e.id === id)
      if (index !== -1) {
        state.educationList.splice(index, 1)
        saveToStorage(state)
      }
    },

    SET_WORK_EXPERIENCE_LIST(state, list) {
      state.workExperienceList = list
      saveToStorage(state)
    },

    ADD_WORK_EXPERIENCE(state, item) {
      const newItem = {
        ...item,
        id: generateId()
      }
      state.workExperienceList.push(newItem)
      saveToStorage(state)
    },

    UPDATE_WORK_EXPERIENCE(state, item) {
      const index = state.workExperienceList.findIndex(w => w.id === item.id)
      if (index !== -1) {
        state.workExperienceList.splice(index, 1, item)
        saveToStorage(state)
      }
    },

    DELETE_WORK_EXPERIENCE(state, id) {
      const index = state.workExperienceList.findIndex(w => w.id === id)
      if (index !== -1) {
        state.workExperienceList.splice(index, 1)
        saveToStorage(state)
      }
    },

    SET_SKILL_CERTIFICATE_LIST(state, list) {
      state.skillCertificateList = list
      saveToStorage(state)
    },

    ADD_SKILL_CERTIFICATE(state, item) {
      const newItem = {
        ...item,
        id: generateId()
      }
      state.skillCertificateList.push(newItem)
      saveToStorage(state)
    },

    UPDATE_SKILL_CERTIFICATE(state, item) {
      const index = state.skillCertificateList.findIndex(s => s.id === item.id)
      if (index !== -1) {
        state.skillCertificateList.splice(index, 1, item)
        saveToStorage(state)
      }
    },

    DELETE_SKILL_CERTIFICATE(state, id) {
      const index = state.skillCertificateList.findIndex(s => s.id === id)
      if (index !== -1) {
        state.skillCertificateList.splice(index, 1)
        saveToStorage(state)
      }
    },

    SET_SETTINGS(state, data) {
      state.settings = {
        ...state.settings,
        ...data
      }
      saveToStorage(state)
    },

    CLEAR_ALL_DATA(state) {
      Object.assign(state, { ...defaultState })
      saveToStorage(state)
    }
  },

  actions: {
    loadFromStorage({ commit }) {
      const data = loadFromStorage()
      if (data) {
        if (data.personalInfo) commit('SET_PERSONAL_INFO', data.personalInfo)
        if (data.educationList) commit('SET_EDUCATION_LIST', data.educationList)
        if (data.workExperienceList) commit('SET_WORK_EXPERIENCE_LIST', data.workExperienceList)
        if (data.skillCertificateList) commit('SET_SKILL_CERTIFICATE_LIST', data.skillCertificateList)
        if (data.settings) commit('SET_SETTINGS', data.settings)
      }
    }
  }
})
