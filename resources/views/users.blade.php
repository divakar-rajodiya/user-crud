<!DOCTYPE html>
<html>
<head>
    <title>User CRUD</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Bootstrap 5 -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
<div class="container mt-5">
    <div class="d-flex justify-content-between">
        <h2>User Management</h2>
        <button class="btn btn-primary mb-3" data-bs-toggle="modal" data-bs-target="#addUserModal">Add User</button>
    </div>

    <table class="table table-bordered">
        <thead>
        <tr>
            <th width="10%">#</th>
            <th>Name</th>
            <th>Email</th>
            <th width="20%">Actions</th>
        </tr>
        </thead>
        <tbody id="userTableBody"></tbody>
    </table>
</div>

@include('partials.add-user-modal')
@include('partials.edit-user-modal')

<!-- jQuery + Bootstrap Bundle -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<!-- Custom AJAX JS -->
<script src="{{ asset('js/user-crud.js') }}"></script>
</body>
</html>
