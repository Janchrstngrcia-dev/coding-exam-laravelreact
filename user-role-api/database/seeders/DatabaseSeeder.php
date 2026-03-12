<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = Role::create([
            'role_name'   => 'Admin',
            'description' => 'Full system access',
        ]);

        User::create([
            'full_name' => 'Super Admin',
            'email'     => 'admin@example.com',
            'password'  => Hash::make('password123'),
            'role_id'   => $admin->id,
        ]);
    }
}