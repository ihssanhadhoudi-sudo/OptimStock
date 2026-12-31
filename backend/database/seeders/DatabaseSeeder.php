<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Comptes de test (RBAC : Super Admin, Gérant, Caissier)
        DB::table('users')->insertOrIgnore([
            [
                'name' => 'Super Admin OptimStock',
                'email' => 'admin@optimstock.ma',
                'password' => Hash::make('Admin@2026'),
                'role' => 'admin',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Hassan (Gérant)',
                'email' => 'gerant@optimstock.ma',
                'password' => Hash::make('Gerant@2026'),
                'role' => 'gerant',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Karim (Caissier)',
                'email' => 'caissier@optimstock.ma',
                'password' => Hash::make('Caissier@2026'),
                'role' => 'caissier',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}