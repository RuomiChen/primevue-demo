<template>
  <Main>
    <div class=" py-12 px-4 sm:px-6 lg:px-8">
      <div>
        <!-- Header Section -->
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold  mb-4">联系我们</h1>
          <p class="text-lg ">有任何问题或建议？我们很乐意听取您的意见</p>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <!-- Contact Form -->
          <div class=" rounded-lg shadow-lg p-8">
            <h2 class="text-2xl font-semibold  mb-6">发送消息</h2>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                  姓名 <span class="text-red-500">*</span>
                </label>
                <InputText id="name" v-model="formData.name" placeholder="请输入您的姓名" class="w-full"
                  :class="{ 'p-invalid': submitted && !formData.name }" />
                <small v-if="submitted && !formData.name" class="text-red-500">姓名为必填项</small>
              </div>

              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                  邮箱 <span class="text-red-500">*</span>
                </label>
                <InputText id="email" v-model="formData.email" type="email" placeholder="your@email.com" class="w-full"
                  :class="{ 'p-invalid': submitted && !isValidEmail }" />
                <small v-if="submitted && !isValidEmail" class="text-red-500">请输入有效的邮箱地址</small>
              </div>

              <div>
                <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
                  电话
                </label>
                <InputText id="phone" v-model="formData.phone" placeholder="请输入您的电话号码" class="w-full" />
              </div>

              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">
                  主题 <span class="text-red-500">*</span>
                </label>
                <Dropdown id="subject" v-model="formData.subject" :options="subjects" optionLabel="label"
                  optionValue="value" placeholder="请选择主题" class="w-full"
                  :class="{ 'p-invalid': submitted && !formData.subject }" />
                <small v-if="submitted && !formData.subject" class="text-red-500">请选择主题</small>
              </div>

              <div>
                <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
                  消息 <span class="text-red-500">*</span>
                </label>
                <Textarea id="message" v-model="formData.message" rows="5" placeholder="请输入您的消息..." class="w-full"
                  :class="{ 'p-invalid': submitted && !formData.message }" />
                <small v-if="submitted && !formData.message" class="text-red-500">消息为必填项</small>
              </div>

              <Button type="submit" label="发送消息" icon="pi pi-send" :loading="loading" class="w-full"
                severity="primary" />
            </form>
          </div>

          <!-- Contact Information -->
          <div class="space-y-6">
            <div class=" rounded-lg shadow-lg p-8">
              <h2 class="text-2xl font-semibold  mb-6">联系信息</h2>

              <div class="space-y-4">
                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <i class="pi pi-map-marker text-indigo-600 text-xl"></i>
                  </div>
                  <div class="ml-4">
                    <h3 class="text-sm font-medium ">地址</h3>
                    <p class="mt-1 text-sm ">中国北京市朝阳区某某街道123号</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <i class="pi pi-phone text-indigo-600 text-xl"></i>
                  </div>
                  <div class="ml-4">
                    <h3 class="text-sm font-medium ">电话</h3>
                    <p class="mt-1 text-sm ">+86 123 4567 8900</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <i class="pi pi-envelope text-indigo-600 text-xl"></i>
                  </div>
                  <div class="ml-4">
                    <h3 class="text-sm font-medium ">邮箱</h3>
                    <p class="mt-1 text-sm ">contact@example.com</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <i class="pi pi-clock text-indigo-600 text-xl"></i>
                  </div>
                  <div class="ml-4">
                    <h3 class="text-sm font-medium ">工作时间</h3>
                    <p class="mt-1 text-sm ">周一至周五: 9:00 - 18:00</p>
                    <p class="text-sm ">周六至周日: 休息</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-indigo-600 rounded-lg shadow-lg p-8 text-white">
              <h3 class="text-xl font-semibold mb-4">关注我们</h3>
              <div class="flex space-x-4">
                <Button icon="pi pi-facebook" rounded text severity="secondary"
                  class="text-white hover:bg-indigo-700" />
                <Button icon="pi pi-twitter" rounded text severity="secondary" class="text-white hover:bg-indigo-700" />
                <Button icon="pi pi-linkedin" rounded text severity="secondary"
                  class="text-white hover:bg-indigo-700" />
                <Button icon="pi pi-github" rounded text severity="secondary" class="text-white hover:bg-indigo-700" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast ref="toast" />
    </div>
  </Main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Button from 'primevue/button'
import Dropdown from 'primevue/dropdown'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import Main from '../layouts/Main.vue'

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

// const toast = useToast()

const formData = ref<FormData>({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const subjects = ref([
  { label: '一般咨询', value: 'general' },
  { label: '技术支持', value: 'support' },
  { label: '商务合作', value: 'business' },
  { label: '产品反馈', value: 'feedback' },
  { label: '其他', value: 'other' }
])

const submitted = ref(false)
const loading = ref(false)

const isValidEmail = computed(() => {
  if (!formData.value.email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(formData.value.email)
})

const handleSubmit = async () => {
  submitted.value = true

  // Validate form
  if (!formData.value.name || !isValidEmail.value || !formData.value.subject || !formData.value.message) {
    // toast.add({
    //   severity: 'error',
    //   summary: '验证失败',
    //   detail: '请填写所有必填项',
    //   life: 3000
    // })
    return
  }

  loading.value = true

  // Simulate API call
  setTimeout(() => {
    loading.value = false
    toast.add({
      severity: 'success',
      summary: '发送成功',
      detail: '我们已收到您的消息，会尽快回复您！',
      life: 3000
    })

    // Reset form
    formData.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }
    submitted.value = false
  }, 1500)
}
</script>

<style scoped>
/* PrimeVue component custom styles */
:deep(.p-inputtext),
:deep(.p-dropdown),
:deep(.p-textarea) {
  border-radius: 0.5rem;
}

:deep(.p-button) {
  border-radius: 0.5rem;
  font-weight: 500;
}

:deep(.p-invalid) {
  border-color: #ef4444;
}
</style>