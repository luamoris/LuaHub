/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODEL: DocumentModel

   Exposes document titles through a list model.

   PUBLIC
   DocumentModel(QObject *parent = nullptr): Creates the model.
   int rowCount(const QModelIndex &parent = {}) const: Returns row count.
   QVariant data(const QModelIndex &index, int role) const: Returns role data.
   QHash<int, QByteArray> roleNames() const: Returns exposed roles.
   void append(const QString &title): Inserts a title.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once

// ########## STANDARD
#include <limits>
#include <stdexcept>


// ########## EXTERNAL
#include <QAbstractListModel>
#include <QStringList>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Exposes an owning sequence of document titles to Qt views. */
class DocumentModel : public QAbstractListModel
{

   Q_OBJECT

public:

   /** Custom data roles exposed to view consumers. */
   enum Role
   {
      titleRole = Qt::UserRole + 1
   };

   /**
    * Creates an empty model.
    * @param parent Owning parent, or nullptr for caller-managed lifetime.
    */
   explicit DocumentModel(QObject *parent = nullptr)
      : QAbstractListModel(parent)
   {}


   /**
    * Returns the number of root rows.
    * @param parent Parent index; valid parents have no children in this list.
    * @return Number of titles at the root, or zero for a valid parent.
    * @note append limits storage to the representable int row count.
    */
   int rowCount(const QModelIndex &parent = {}) const override
   {

      return parent.isValid() ? 0 : static_cast<int>(titles_.size());

   }


   /**
    * Returns a title for a valid supported index and role.
    * @param index Index belonging to this model and its only column.
    * @param role Requested role, such as titleRole or Qt::DisplayRole.
    * @return The title, or an invalid QVariant for an unsupported request.
    */
   QVariant data(const QModelIndex &index, int role) const override
   {

      if (!index.isValid() || index.model() != this || index.column() != 0 ||
          index.row() < 0 || index.row() >= rowCount())
      {
         return {};
      }

      if (role == titleRole || role == Qt::DisplayRole)
      {
         return titles_.at(index.row());
      }

      return {};

   }


   /**
    * Returns stable QML role names.
    * @return Standard roles extended with the custom title role.
    */
   QHash<int, QByteArray> roleNames() const override
   {

      auto roles = QAbstractListModel::roleNames();
      roles.insert(titleRole, "title");
      return roles;

   }


   /**
    * Inserts a title on the owning thread.
    * @param title Title to append; an empty value is permitted.
    * @throws std::length_error If another row would exceed the int row limit.
    */
   void append(const QString &title)
   {

      if (titles_.size() >= std::numeric_limits<int>::max())
      {
         throw std::length_error("Model row limit exceeded.");
      }

      const int row = rowCount();

      beginInsertRows({}, row, row);
      titles_.append(title);
      endInsertRows();

   }


private:

   /** Authoritative title storage in model row order. */
   QStringList titles_;

};
