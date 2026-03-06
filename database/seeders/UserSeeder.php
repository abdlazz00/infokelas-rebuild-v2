<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Super Admin InfoKelas',
            'email' => 'superadmin@infokelas.com',
            'password' => Hash::make('password'),
            'role' => 'superadmin',
        ]);

        User::create([
            'name' => 'Guru Budi (Tenant)',
            'email' => 'tenant@infokelas.com',
            'password' => Hash::make('password'),
            'role' => 'tenant',
        ]);

        User::create([
            'name' => 'Siswa Andi',
            'email' => 'student@infokelas.com',
            'password' => Hash::make('password'),
            'role' => 'student',
        ]);
    }
}
