from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

User = get_user_model()

class Command(BaseCommand):
    help = 'Create test users for Manager and Intern roles'

    def handle(self, *args, **kwargs):
        # Create Manager user
        manager, created = User.objects.get_or_create(
            username='manager1',
            defaults={
                'email': 'manager@example.com',
                'role': 'manager'
            }
        )
        if created:
            manager.set_password('1234')
            manager.save()
            self.stdout.write(
                self.style.SUCCESS('Successfully created Manager user: manager1 / 1234')
            )
        else:
            self.stdout.write('Manager user already exists')

        # Create Intern user
        intern, created = User.objects.get_or_create(
            username='intern1',
            defaults={
                'email': 'intern@example.com',
                'role': 'intern'
            }
        )
        if created:
            intern.set_password('1234')
            intern.save()
            self.stdout.write(
                self.style.SUCCESS('Successfully created Intern user: intern1 / 1234')
            )
        else:
            self.stdout.write('Intern user already exists')

        # Create Admin user
        admin, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email': 'admin@example.com',
                'role': 'admin',
                'is_staff': True,
                'is_superuser': True
            }
        )
        if created:
            admin.set_password('1234')
            admin.save()
            self.stdout.write(
                self.style.SUCCESS('Successfully created Admin user: admin / 1234')
            )
        else:
            self.stdout.write('Admin user already exists')

        self.stdout.write(
            self.style.SUCCESS('Test users created successfully!')
        )