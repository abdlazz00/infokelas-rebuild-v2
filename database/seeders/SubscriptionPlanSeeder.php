<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\SubscriptionPlan;

class SubscriptionPlanSeeder extends Seeder
{
    public function run(): void
    {
        // Paket Basic (Gratis)
        SubscriptionPlan::create([
            'name' => 'Basic',
            'description' => 'Paket pemula gratis untuk mencoba sistem InfoKelas.',
            'price_monthly' => 0,
            'price_annually' => 0,
            'max_classrooms' => 1,
            'max_students' => 20,
            'storage_limit_mb' => 250,
            'has_wa_integration' => false,
            'max_wa_groups' => 0,
            'is_active' => true,
        ]);

        // Paket Pro
        SubscriptionPlan::create([
            'name' => 'Pro',
            'description' => 'Pilihan tepat untuk guru atau bimbel dengan banyak kelas.',
            'price_monthly' => 129000,
            'price_annually' => 1290000,
            'max_classrooms' => 8,
            'max_students' => 200,
            'storage_limit_mb' => 10240, // 10GB
            'has_wa_integration' => true,
            'max_wa_groups' => 5,
            'is_active' => true,
        ]);

        // Paket Enterprise
        SubscriptionPlan::create([
            'name' => 'Enterprise',
            'description' => 'Paket tanpa batas untuk sekolah atau instansi besar.',
            'price_monthly' => 299000,
            'price_annually' => 2990000,
            'max_classrooms' => -1,
            'max_students' => -1,
            'storage_limit_mb' => 51200, // 50GB
            'has_wa_integration' => true,
            'max_wa_groups' => -1,
            'is_active' => true,
        ]);
    }
}
