<template>
    <section class="container-lp">
        <div class="div-lp">
        <h1 class="title-text-lp">Listado <span class="span-text-lp">Persona</span></h1>
        
        <button class="btn btn-primary mb-3" @click="resetForm()" data-bs-toggle="modal" data-bs-target="#modalPerson">
            Agregar Nueva Persona
        </button>

        <button class="btn btn-primary mb-3" @click="listPeople()">
            Listar personas
        </button>

            <table class="table table-striped p-5">
            <thead>
                <tr>
                <th scope="col">#</th>
                <th scope="col">Nombre</th>
                <th scope="col">Documento</th>
                <th scope="col">Email</th>
                <th scope="col">Telefono</th>
                <th scope="col">Porcentaje</th>
                <th scope="col">Posicion</th>
                <th>Acciones</th>
                </tr>
            </thead>
        <tbody>
                <tr v-for="person, index in items" :key="person.id">
                    <td>{{ index + 1 }}</td>
                    <td>{{ person.name }}</td>
                    <td>{{ person.document_number }}</td>
                    <td>{{ person.email }}</td>
                    <td>{{ person.phone_number }}</td>
                    <td>{{ person.percentage }}</td>
                    <td>{{ person.position.name }}</td>
                    <td> 
                        
                        <button class="btn-edit-person" @click="seteditPerson(person)" data-bs-toggle="modal" data-bs-target="#modalPerson">
                            Editar
                        </button>
                    </td>
                </tr>
            </tbody>
            </table> 
        </div>

        <!-- Modal para la creación y edición de personas -->
        <div class="modal fade font-family-modal" id="modalPerson" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" @hidden.prevent="resetForm()">
        <div class="modal-dialog">
            <div class="modal-content">
            <div class="modal-header">
                <h1 class="modal-title fs-5" id="exampleModalLabel">{{isEditing ? 'Editar Persona' : 'Ingrese los datos de la nueva persona' }}</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Nombre</label>
                    <input 
                        type="text" 
                        class="form-control" 
                        id="recipient-name" 
                        v-model="person.name" 
                        placeholder="Nombre de la persona" 
                        required>
                </div>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Documento:</label>
                    <input 
                        type="text" 
                        class="form-control" 
                        id="recipient-name" 
                        v-model="person.document_number" 
                        placeholder="Documento de la persona" 
                        required>
                </div>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Email:</label>
                    <input 
                        type="email" 
                        class="form-control" 
                        id="recipient-name" 
                        v-model="person.email" 
                        placeholder="Email de la persona" 
                        required>
                </div>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Telefono:</label>
                    <input 
                        type="text" 
                        class="form-control" 
                        id="recipient-name" 
                        v-model="person.phone_number" 
                        placeholder="Telefono de la persona" 
                        required>
                </div>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Porcentaje:</label>
                    <input 
                        type="number" 
                        class="form-control" 
                        id="recipient-name" 
                        v-model="person.percentage" 
                        placeholder="Porcentaje de la persona" 
                        required>
                </div>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Posicion:</label>
                    <select class="form-select" aria-label="Disabled select example" v-model="person.position_id" required>
                        <option selected>Seleccione una posicion</option>
                        <option v-for="position in positions" :key="position.id" :value="position.id">
                            {{ position.name }}
                        </option>
                    </select>
                </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-close-person" data-bs-dismiss="modal">Cerrar</button>
                <button @click="submitPerson()" type="button" class=" btn-primary" data-bs-dismiss="modal">{{isEditing ? 'Actualizar' : 'Crear' }}</button>
            </div>
            </div>
        </div>
        </div>
    </section>
</template>

<script>
import axios from 'axios';

export default {
    name: 'ListPeople',
    data() {
        return {
            items: [],
            positions: [],
            isEditing: false,
            person: {
                id: null,
                name: null,
                document_number: null,
                email: null,
                phone_number: null,
                percentage: null,
                position_id: null
            },
            }
    },
    mounted() {
        this.listPeople();
        this.listPositions();
    },
    methods: {
        listPeople(){
            axios.get('http://localhost:8000/api/people')
            .then(response => {
                console.log(response.data.data);
                this.items = response.data.data;
            })
            .catch(error => {
                console.log(error);
            });
        },
        listPositions(){
            axios.get('http://localhost:8000/api/positions')
            .then(response => {
                console.log('Posiciones:', response.data.data);
                this.positions = response.data.data;
            })
            .catch(error => {
                console.log('Error al obtener posiciones:', error);
            });
        },
        seteditPerson(person){
            this.isEditing = true;
            this.person = {
                id: person.id,
                name: person.name,
                document_number: person.document_number,
                email: person.email,
                phone_number: person.phone_number,
                percentage: person.percentage,
                position_id: person.position_id
            };
        },
        submitPerson(){
            if(this.isEditing){
                this.updatePerson();
            }else{
                this.createPerson();
            }
        },
        resetForm(){
            this.isEditing = false;
            this.person = {
                id: null,
                name: null,
                document_number: null,
                email: null,
                phone_number: null,
                percentage: null,
                position_id: null
            };
        },
        updatePerson(){
            axios.put(`http://localhost:8000/api/people/${this.person.id}`, this.person)
            .then(response => {
                console.log(response.data.data);
                this.listPeople();
            })
            .catch(error => {
                console.log(error);
            });
        },
        createPerson(){
            axios.post('http://localhost:8000/api/people', this.person)
            .then(response => {
                console.log(response.data.data);
                this.listPeople();
            })
            .catch(error => {
                console.log(error);
            });
        }
    }
}
</script>

<style scoped>

.container-lp{
    background-color: rgb(190, 147, 183);
    min-height: 90vh;
    font-family: "Quicksand", sans-serif;
    padding: 0px 15px 10px 15px;
}

.title-text-lp .span-text-lp{
    font-size: 38px;
}

.div-lp{
    display: flex;
    flex-direction: column;
    align-items: center;
}

.title-text-lp, .label-text-lp, .p-lp{
    color: white;
    font-size: 38px;
}

.label-text-lp{
    margin: 10px 0px;
}

.span-text-lp{
    color: #93BEA9;
}


.btn-primary {
    background-color: #93BEA9;
    border-color: #93BEA9;
    color: white;
    padding: 10px 20px;
    border-radius: 20px;
}

.btn-primary:hover {
    background-color: #7da896;
    border-color: #7da896;
}

.btn-edit-person{
    border: none;
    background-color: #93BEA9;
    color: white;
    border-radius: 20px;
    height:  20px;
    font-size: 12px;
    margin-right: 10px;
    width: 50px;
}

.btn-close-person{
    border: 2px solid   #93BEA9;
    color:  #93BEA9;
    padding: 10px 20px;
    border-radius: 20px;
}

</style>