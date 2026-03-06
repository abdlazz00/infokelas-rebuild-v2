<?php

namespace App\Providers;

use App\Repositories\Contracts\AssignmentRepositoryInterface;
use App\Repositories\Contracts\AssignmentSubmissionRepositoryInterface;
use App\Repositories\Contracts\ClassroomRepositoryInterface;
use App\Repositories\Contracts\MaterialRepositoryInterface;
use App\Repositories\Contracts\ScheduleRepositoryInterface;
use App\Repositories\Contracts\SubjectRepositoryInterface;
use App\Repositories\Contracts\SubscriptionPlanRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Repositories\Contracts\WaGroupRepositoryInterface;
use App\Repositories\Eloquent\AssignmentRepository;
use App\Repositories\Eloquent\AssignmentSubmissionRepository;
use App\Repositories\Eloquent\ClassroomRepository;
use App\Repositories\Eloquent\MaterialRepository;
use App\Repositories\Eloquent\ScheduleRepository;
use App\Repositories\Eloquent\SubjectRepository;
use App\Repositories\Eloquent\SubscriptionPlanRepository;
use App\Repositories\Eloquent\UserRepository;
use App\Repositories\Eloquent\WaGroupRepository;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
        $this->app->bind(
            ClassroomRepositoryInterface::class,
            ClassroomRepository::class
        );

        $this->app->bind(
            SubjectRepositoryInterface::class,
            SubjectRepository::class
        );

        $this->app->bind(
            MaterialRepositoryInterface::class,
            MaterialRepository::class
        );

        $this->app->bind(
            AssignmentRepositoryInterface::class,
            AssignmentRepository::class
        );

        $this->app->bind(
            ScheduleRepositoryInterface::class,
            ScheduleRepository::class
        );

        $this->app->bind(
            AssignmentSubmissionRepositoryInterface::class,
            AssignmentSubmissionRepository::class
        );

        $this->app->bind(
            UserRepositoryInterface::class,
            UserRepository::class,
        );

        $this->app->bind(
            SubscriptionPlanRepositoryInterface::class,
            SubscriptionPlanRepository::class
        );

        $this->app->bind(
            WaGroupRepositoryInterface::class,
            WaGroupRepository::class
        );
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
    }
}
