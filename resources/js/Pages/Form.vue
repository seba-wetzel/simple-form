<template>
    <div class="min-h-screen bg-gray-50 p-6">
        <div class="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
            <h1 class="text-2xl font-semibold">Contacto</h1>

            <Vueform
                class="mt-6"
                :schema="schema"
                @submit="submit"
                :endpoint="false"
            />
        </div>
    </div>
</template>

<script setup>
import { router } from "@inertiajs/vue3";

const schema = {
    name: {
        type: "text",
        label: "Nombre",
        rules: "required|min:3",
    },
    email: {
        type: "text",
        label: "Email",
        rules: "required|email",
    },
    message: {
        type: "textarea",
        label: "Mensaje",
        rules: "required|min:10",
    },
    submit: {
        type: "button",
        buttonLabel: "Enviar",
        submits: true,
        full: true,
    },
};

function submit(form$) {
    // form$.data contiene los valores
    router.post("/form", form$.data);
}
</script>
