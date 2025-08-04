$(function () {
    fetchUsers();

    function fetchUsers() {
        $.ajax({
            url: '/users',
            type: 'GET',
            success: function (res) {
                let rows = '';
                $.each(res.users, function (i, user) {
                    rows += `<tr>
                        <td>${i + 1}</td>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>
                           <button class="btn btn-sm btn-outline-info editBtn" data-id="${user.id}" title="Edit">
                                <i class="fas fa-edit"></i>
                           </button>
                           <button class="btn btn-sm btn-outline-danger deleteBtn" data-id="${user.id}" title="Delete">
                               <i class="fas fa-trash-alt"></i>
                           </button>
                        </td>
                    </tr>`;
                });
                $('#userTableBody').html(rows);
            }
        });
    }

    $('#addUserForm').on('submit', function (e) {
        e.preventDefault();
        clearErrors();

        const formData = {
            name: $(this).find('[name="name"]').val(),
            email: $(this).find('[name="email"]').val(),
            password: $(this).find('[name="password"]').val(),
            _token: $('meta[name="csrf-token"]').attr('content')
        };

        $.ajax({
            url: '/users',
            type: 'POST',
            data: formData,
            success: function (res) {
                $('#addUserModal').modal('hide');
                $('#addUserForm')[0].reset();
                fetchUsers();
            },
            error: function (err) {
                const errors = err.responseJSON.errors;
                $('#add-name-error').text(errors?.name ?? '');
                $('#add-email-error').text(errors?.email ?? '');
                $('#add-password-error').text(errors?.password ?? '');
            }
        });
    });

    $(document).on('click', '.editBtn', function () {
        const id = $(this).data('id');

        $.ajax({
            url: `/users/${id}/edit`,
            type: 'GET',
            success: function (res) {
                $('#editUserId').val(res.user.id);
                $('#editName').val(res.user.name);
                $('#editEmail').val(res.user.email);
                $('#editUserModal').modal('show');
            }
        });
    });

    $('#editUserForm').on('submit', function (e) {
        e.preventDefault();
        clearErrors();

        const id = $('#editUserId').val();
        const data = {
            name: $('#editName').val(),
            email: $('#editEmail').val(),
            _method: 'PUT',
            _token: $('meta[name="csrf-token"]').attr('content')
        };

        $.ajax({
            url: `/users/${id}`,
            type: 'POST',
            data: data,
            success: function (res) {
                $('#editUserModal').modal('hide');
                fetchUsers();
            },
            error: function (err) {
                const errors = err.responseJSON.errors;
                $('#edit-name-error').text(errors?.name ?? '');
                $('#edit-email-error').text(errors?.email ?? '');
            }
        });
    });

    $(document).on('click', '.deleteBtn', function () {
        if (!confirm('Are you sure?')) return;

        const id = $(this).data('id');

        $.ajax({
            url: `/users/${id}`,
            type: 'POST',
            data: {
                _method: 'DELETE',
                _token: $('meta[name="csrf-token"]').attr('content')
            },
            success: function () {
                fetchUsers();
            }
        });
    });

    function clearErrors() {
        $('small.text-danger').text('');
    }
});
