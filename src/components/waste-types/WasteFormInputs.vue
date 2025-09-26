<script>

import { defineComponent } from 'vue';

export default defineComponent({

    name: 'WasteFormInputs',

    props: {
        waste: {
            type: Object,
            required: true,
        },

    },

});

</script>

<template>

    <div class="mb-2">
        <label for="name" class="form-label">Nome do resíduo</label>
        <input type="text" class="form-control" id="name" v-model="waste.name">
    </div>

    <div class="mb-2">
        <label for="description" class="form-label">Descrição</label>
        <textarea class="form-control" rows="5" id="description" v-model="waste.description"></textarea>
    </div>



</template>

<style scoped></style>